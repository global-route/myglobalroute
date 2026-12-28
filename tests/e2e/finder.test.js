const puppeteer = require('puppeteer');

describe('Find MyPathway - Browser E2E', () => {
  let browser;
  let page;
  const BASE_URL = process.env.TEST_URL || 'http://localhost:8080';

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
  });

  afterAll(async () => {
    await browser.close();
  });

  beforeEach(async () => {
    page = await browser.newPage();
    await page.goto(`${BASE_URL}/pages/find-mypathway`, { waitUntil: 'networkidle0' });
  });

  afterEach(async () => {
    await page.close();
  });

  test('should load Find MyPathway page', async () => {
    const title = await page.title();
    expect(title).toContain('Find');
    
    const h1 = await page.$eval('h1', el => el.textContent);
    expect(h1).toBeTruthy();
  });

  test('should show pathway results when filters selected', async () => {
    // Select passport
    await page.select('#passport', 'NG');
    
    // Select purpose
    await page.click('input[value="study"]');
    
    // Wait for results
    await page.waitForSelector('#pathway-cards article', { timeout: 5000 });
    
    // Check results rendered
    const results = await page.$$('#pathway-cards article');
    expect(results.length).toBeGreaterThan(0);
  });

  test('should handle no-match scenario gracefully', async () => {
    // Select invalid combination
    await page.select('#passport', 'XX'); // Invalid passport
    
    // Check for no-match message or empty state
    const noResults = await page.$('.no-results, .empty-state');
    expect(noResults).toBeTruthy();
  });

  test('should filter results by destination country', async () => {
    // Select filters
    await page.select('#passport', 'NG');
    await page.click('input[value="work"]');
    
    // Wait for initial results
    await page.waitForSelector('#pathway-cards article');
    const initialCount = (await page.$$('#pathway-cards article')).length;
    
    // Apply destination filter
    await page.select('#destination', 'CA');
    await page.waitForTimeout(500); // Wait for filter to apply
    
    // Check filtered results
    const filteredResults = await page.$$('#pathway-cards article');
    expect(filteredResults.length).toBeLessThanOrEqual(initialCount);
  });

  test('should navigate to pathway detail page', async () => {
    // Select filters and get results
    await page.select('#passport', 'NG');
    await page.click('input[value="study"]');
    await page.waitForSelector('#pathway-cards article a');
    
    // Click first result
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle0' }),
      page.click('#pathway-cards article a')
    ]);
    
    // Verify we're on pathway detail page
    const url = page.url();
    expect(url).toMatch(/\/pathways\/[a-z-]+/);
  });
});
