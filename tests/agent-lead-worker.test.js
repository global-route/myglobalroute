const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadWorker({ fetchImpl }) {
  const source = fs.readFileSync(path.join(__dirname, '../workers/agent-lead.js'), 'utf8')
    .replace('export default {', 'const worker = {');

  class MockResponse {
    constructor(body, init = {}) {
      this.body = body;
      this.status = init.status || 200;
      this.headers = init.headers || {};
    }
    async json() {
      return JSON.parse(this.body);
    }
  }

  const context = {
    fetch: fetchImpl,
    Response: MockResponse,
    Date,
    URL,
    JSON,
    Promise,
    console: { error: jest.fn(), log: jest.fn() }
  };

  return vm.runInNewContext(`${source}\nworker;`, context);
}

function makeRequest(method, body, url = 'https://mypathway2global.org.uk/api/agent-lead') {
  return {
    method,
    url,
    async json() {
      if (typeof body === 'string') return JSON.parse(body);
      return body;
    }
  };
}

describe('workers/agent-lead.js', () => {
  const validLead = {
    name: 'Ada Obi',
    email: 'ada@example.com',
    whatsapp: '+2348012345678',
    agentId: 'agent-verified-1',
    corridor: 'NG-DE',
    occupation: 'software_it',
    skillLevel: 'skilled',
    passport: 'NG',
    availability: 'Immediately',
    no_fees_paid: true,
    referral_understood: true
  };

  const verifiedAgent = {
    id: 'agent-verified-1',
    name: 'Verified Partner Ltd',
    verificationStatus: 'verified',
    contactEmail: 'leads@partner.example',
    notifications: {
      slackWebhookUrl: 'https://hooks.slack.com/services/T000/B000/XXX',
      telegramBotToken: 'bot-token',
      telegramChatId: '12345'
    }
  };

  test('handles OPTIONS preflight and rejects non-POST methods', async () => {
    const worker = loadWorker({ fetchImpl: jest.fn() });
    const optRes = await worker.fetch(makeRequest('OPTIONS'), {});
    expect(optRes.status).toBe(204);
    expect(optRes.headers['Access-Control-Allow-Origin']).toBe('https://mypathway2global.org.uk');

    const getRes = await worker.fetch(makeRequest('GET'), {});
    expect(getRes.status).toBe(405);
  });

  test('validates required lead fields and safety confirmations', async () => {
    const worker = loadWorker({ fetchImpl: jest.fn() });

    const badEmail = await worker.fetch(makeRequest('POST', { ...validLead, email: 'invalid' }), {});
    expect(badEmail.status).toBe(400);
    expect((await badEmail.json()).error).toMatch(/valid email/i);

    const noFeesCheck = await worker.fetch(makeRequest('POST', { ...validLead, no_fees_paid: false }), {});
    expect(noFeesCheck.status).toBe(400);
    expect((await noFeesCheck.json()).error).toMatch(/no_fees_paid/i);
  });

  test('rejects unverified or unknown agents with 404', async () => {
    const fetchMock = jest.fn(async () => ({
      ok: true,
      json: async () => ({
        agents: [{ ...verifiedAgent, verificationStatus: 'pending' }]
      })
    }));
    const worker = loadWorker({ fetchImpl: fetchMock });

    const res = await worker.fetch(makeRequest('POST', validLead), {});
    expect(res.status).toBe(404);
  });

  test('fans out lead to Slack, Telegram, and Resend email fallback for verified agents', async () => {
    const fetchMock = jest.fn(async (url) => {
      if (url.endsWith('/data/agents.json')) {
        return { ok: true, json: async () => ({ agents: [verifiedAgent] }) };
      }
      return { ok: true, status: 200 };
    });

    const worker = loadWorker({ fetchImpl: fetchMock });
    const res = await worker.fetch(makeRequest('POST', validLead), {
      RESEND_API_KEY: 're_test_123',
      LEADS_FROM_EMAIL: 'leads@mypathway2global.org.uk'
    });

    expect(res.status).toBe(200);
    const payload = await res.json();
    expect(payload.ok).toBe(true);
    expect(payload.channels.map(c => c.channel)).toEqual(['slack', 'telegram', 'email']);
    expect(payload.channels.every(c => c.ok)).toBe(true);
  });

  test('returns 502 when all notification channels fail', async () => {
    const fetchMock = jest.fn(async (url) => {
      if (url.endsWith('/data/agents.json')) {
        return { ok: true, json: async () => ({ agents: [verifiedAgent] }) };
      }
      return { ok: false, status: 500 };
    });

    const worker = loadWorker({ fetchImpl: fetchMock });
    const res = await worker.fetch(makeRequest('POST', validLead), {});
    expect(res.status).toBe(502);
  });

  test('requires explicit consent and valid email for newsletter signup', async () => {
    const worker = loadWorker({ fetchImpl: jest.fn() });

    const badEmail = await worker.fetch(
      makeRequest('POST', { email: 'invalid', newsletter_consent: true }, 'https://mypathway2global.org.uk/api/newsletter'),
      { RESEND_API_KEY: 're_test', RESEND_NEWSLETTER_SEGMENT_ID: 'segment-test' }
    );
    expect(badEmail.status).toBe(400);

    const noConsent = await worker.fetch(
      makeRequest('POST', { email: 'reader@example.com', newsletter_consent: false }, 'https://mypathway2global.org.uk/api/newsletter'),
      { RESEND_API_KEY: 're_test', RESEND_NEWSLETTER_SEGMENT_ID: 'segment-test' }
    );
    expect(noConsent.status).toBe(400);
  });

  test('adds an explicitly consented reader to the configured Resend segment', async () => {
    const fetchMock = jest.fn(async () => ({ ok: true, status: 200 }));
    const worker = loadWorker({ fetchImpl: fetchMock });

    const res = await worker.fetch(
      makeRequest(
        'POST',
        { email: 'reader@example.com', newsletter_consent: true },
        'https://mypathway2global.org.uk/api/newsletter'
      ),
      { RESEND_API_KEY: 're_test', RESEND_NEWSLETTER_SEGMENT_ID: 'segment-test' }
    );

    expect(res.status).toBe(200);
    expect((await res.json()).channel).toBe('resend');
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.resend.com/contacts',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          email: 'reader@example.com',
          unsubscribed: false,
          segments: [{ id: 'segment-test' }],
        }),
      })
    );
  });
});
