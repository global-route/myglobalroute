const fs = require('fs');
const path = require('path');

describe('blocking analytics consent', () => {
  test('requires analytics consent for custom events and has no reject or close control', () => {
    const source = fs.readFileSync(
      path.join(__dirname, '..', 'src', 'js', 'analytics.js'),
      'utf8'
    );

    // Note: This consent UI gates custom event tracking via GlobalRoute.Analytics.track().
    // Sabilytics page-view tracking (Tier 1) fires before this UI appears - see MEASUREMENT_IMPLEMENTATION.md
    expect(source).toContain('Analytics consent is required to continue.');
    expect(source).toContain("const analyticsAllowed = banner.querySelector('[data-consent-option=\"analytics\"]')?.checked;");
    expect(source).not.toContain('data-reject-consent');
  });

  test('provides a blocking consent backdrop', () => {
    const source = fs.readFileSync(
      path.join(__dirname, '..', 'src', 'css', 'styles.css'),
      'utf8'
    );

    expect(source).toContain('#analytics-consent-backdrop');
    expect(source).toMatch(/#analytics-consent\s*\{[\s\S]*z-index:\s*10001/);
  });

  test('loads Adsterra adapter only after advertising consent', () => {
    const source = fs.readFileSync(
      path.join(__dirname, '..', 'src', 'js', 'analytics.js'),
      'utf8'
    );

    expect(source).toContain("if (advertisingChoice === 'granted') loadAdsterraAdapter();");
    expect(source).toContain("script.src = '/js/adsterra-adapter.js?v=2';");
  });
});
