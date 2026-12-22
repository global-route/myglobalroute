const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const edgeHeaders = fs.readFileSync(path.join(root, 'public/_headers'), 'utf8');

function policyFromHeaders() {
  const line = edgeHeaders.split(/\r?\n/).find(value => value.trim().startsWith('Content-Security-Policy:'));
  return line ? line.slice(line.indexOf(':') + 1).trim() : '';
}

describe('Cloudflare static edge security-header configuration', () => {
  test('serves a Content Security Policy through the edge headers', () => {
    expect(policyFromHeaders()).not.toBe('');
  });

  test('disables plugin content and restricts base URI', () => {
    const policy = policyFromHeaders();
    expect(policy).toContain("base-uri 'self'");
    expect(policy).toContain("object-src 'none'");
    expect(policy).toContain('upgrade-insecure-requests');
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).toContain("default-src 'self'");
  });
});
