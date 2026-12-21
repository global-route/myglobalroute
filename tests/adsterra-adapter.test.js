const fs = require('fs');
const path = require('path');

describe('Adsterra consent-aware adapter', () => {
  test('includes native, social-bar, and Smartlink configuration without auto-navigation', () => {
    const adapter = fs.readFileSync(
      path.join(__dirname, '..', 'src', 'js', 'adsterra-adapter.js'),
      'utf8'
    );

    expect(adapter).toContain('7cf6f927186abea0c8c7cbcc8ccd4195d');
    expect(adapter).toContain('c86cb227133a9244abcced169d5dbf8f');
    expect(adapter).not.toContain('location.href');
    expect(adapter).not.toContain('window.open');
  });
});
