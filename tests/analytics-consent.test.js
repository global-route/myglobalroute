const fs = require('fs');
const path = require('path');

describe('non-blocking privacy-aware consent', () => {
  test('allows users to reject optional cookies without blocking page content', () => {
    const source = fs.readFileSync(
      path.join(__dirname, '..', 'src', 'js', 'analytics.js'),
      'utf8'
    );

    expect(source).toContain('data-reject-consent');
    expect(source).toContain('data-save-consent');
    expect(source).toContain("let advertisingConsentState = 'unknown';");
    expect(source).not.toContain('Analytics consent is required to continue.');
    expect(source).toContain('updateConsentBackdrop(false);');
    expect(source).toContain('updateConsentPageBlocking(false);');
  });

  test('does not force-grant advertising consent or auto-load Adsterra', () => {
    const source = fs.readFileSync(
      path.join(__dirname, '..', 'src', 'js', 'analytics.js'),
      'utf8'
    );

    expect(source).not.toContain("let advertisingConsentState = 'granted';");
    expect(source).not.toContain("setAdvertisingConsent('granted')");
    expect(source).not.toContain('if (advertisingChoice === \'granted\') loadAdsterraAdapter();');
  });

  test('keeps consent banner styles defined', () => {
    const source = fs.readFileSync(
      path.join(__dirname, '..', 'src', 'css', 'styles.css'),
      'utf8'
    );

    expect(source).toMatch(/#analytics-consent\s*\{[\s\S]*z-index:\s*10001/);
  });
});
