const Monetization = require('../src/js/monetization');
const fs = require('fs');
const path = require('path');

const adEnabledTemplates = [
  'src/index.html',
  'content/blog/index.njk',
  'src/pages/blog.html',
  'src/templates/blog-post.njk',
  'src/pages/calculator.html',
  'src/pages/student-playbook.html',
  'src/pages/professional-playbook.html',
  'src/pages/business-playbook.html'
];

describe('monetization configuration', () => {
  test('keeps ad inventory configuration-driven', () => {
    expect(Monetization.getAdSlot('ad_article_top')).toEqual(expect.objectContaining({
      pageTypes: ['blog', 'blog-post', 'guide']
    }));
  });

  test('requires consent and excludes recommendation workflows from display ads', () => {
    expect(Monetization.canRenderAd('ad_article_top', 'blog', false)).toBe(false);
    expect(Monetization.canRenderAd('ad_article_top', 'blog', true)).toBe(true);
    expect(Monetization.canRenderAd('ad_article_top', 'find-my-route', true)).toBe(false);
    expect(Monetization.canRenderAd('ad_calculator_result', 'calculator', true)).toBe(true);
  });

  test('supports contextual partner slots without payout-based ranking', () => {
    expect(Monetization.canRenderPartner('partner_education', 'pathway')).toBe(true);
    expect(Monetization.canRenderPartner('partner_education', 'search')).toBe(false);
    expect(Monetization.getPartnerSlot('partner_education').categories).toContain('education');
  });

  test('requires an explicit provider adapter before an ad can be mounted', () => {
    expect(() => Monetization.setAdProvider({})).toThrow('Ad provider must expose mount(host, context)');
    expect(() => Monetization.setAdProvider(null)).not.toThrow();
  });

  test('rejects unknown inventory', () => {
    expect(Monetization.getAdSlot('unknown')).toBeNull();
    expect(Monetization.getPartnerSlot('unknown')).toBeNull();
  });

  test('AdSense adapter requires dashboard-supplied numeric IDs', () => {
    const source = fs.readFileSync(
      path.join(__dirname, '..', 'src/js/admob-loader.js'),
      'utf8'
    );
    expect(source).toContain('const AD_UNIT_MAP');
    expect(source).toContain('ad_article_top:');
    expect(source).toContain("ad_article_top: '7764467887'");
    expect(source).toContain("ad_article_mid: '5666642958'");
    expect(source).toContain("ad_article_end: '1667688191'");
    expect(source).toContain('/^\\d{10,}$/');
    expect(source).toContain('return false');
  });

  test('uses explicit page-type contracts', () => {
    expect(Monetization.canRenderAd('ad_article_top', 'blog', true)).toBe(true);
    expect(Monetization.canRenderAd('ad_article_top', 'country', true)).toBe(false);
    expect(Monetization.canRenderAd('ad_country_mid', 'country', true)).toBe(true);
    expect(Monetization.canRenderAd('ad_homepage_secondary', 'home', true)).toBe(true);
  });

  test.each(adEnabledTemplates)(
    '%s loads AdSense only through the consent-aware adapter',
    (templatePath) => {
      const source = fs.readFileSync(
        path.join(__dirname, '..', templatePath),
        'utf8'
      );

      expect(source).not.toContain('pagead/js/adsbygoogle.js');
      expect(source).toContain('/js/admob-loader.js');
    }
  );
});
