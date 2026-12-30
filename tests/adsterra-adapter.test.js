const fs = require('fs');
const path = require('path');

describe('Adsterra adapter - disabled during AdSense review', () => {
  test('adapter is disabled and returns false immediately', () => {
    const adapter = fs.readFileSync(
      path.join(__dirname, '..', 'src', 'js', 'adsterra-adapter.js'),
      'utf8'
    );

    // Verify adapter is disabled
    expect(adapter).toContain('mount()');
    expect(adapter).toContain('return false');
    expect(adapter).toContain('GlobalRoute.AdsterraAdapter');
    
    // Verify no active ad network IDs or scripts
    expect(adapter).not.toContain('7cf6f927186abea0c8c7cbcc8ccd4195d');
    expect(adapter).not.toContain('c86cb227133a9244abcced169d5dbf8f');
    expect(adapter).not.toContain('location.href');
    expect(adapter).not.toContain('window.open');
    expect(adapter).not.toContain('loadScript');
  });
});
