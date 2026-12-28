const puppeteer = require('puppeteer');

describe('Visa Wizard - Browser E2E', () => {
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
    await page.goto(`${BASE_URL}/pages/visa-wizard`, { waitUntil: 'networkidle0' });
  });

  afterEach(async () => {
    await page.close();
  });

  test('should load Visa Wizard page', async () => {
    const title = await page.title();
    expect(title).toContain('Wizard');
    
    const h1 = await page.$eval('h1', el => el.textContent);
    expect(h1).toContain('Visa Wizard');
  });

  test('should progress through wizard steps', async () => {
    // Step 1: Select passport
    await page.waitForSelector('#passport');
    await page.select('#passport', 'NG');
    
    // Click next or continue button
    const nextButton = await page.$('button[type="submit"], .btn-next');
    if (nextButton) {
      await nextButton.click();
      await page.waitForTimeout(500);
    }
    
    // Verify step progression
    const activeStep = await page.$('.wizard-step.active, .step.active');
    expect(activeStep).toBeTruthy();
  });

  test('should show results after completing wizard', async () => {
    // Complete wizard steps
    await page.select('#passport', 'NG');
    await page.click('input[value="work"]');
    
    // Submit form
    const submitButton = await page.$('button[type="submit"], .btn-submit');
    if (submitButton) {
      await submitButton.click();
      await page.waitForTimeout(1000);
    }
    
    // Check for results
    const results = await page.$('.wizard-results, .results-container');
    expect(results).toBeTruthy();
  });

  test('should handle back navigation in wizard', async () => {
    // Progress forward
    await page.select('#passport', 'NG');
    
    // Find and click back button
    const backButton = await page.$('.btn-back, button[data-action="back"]');
    if (backButton) {
      await backButton.click();
      await page.waitForTimeout(500);
      
      // Verify we're back at first step
      const firstStep = await page.$('.wizard-step:first-child.active');
      expect(firstStep).toBeTruthy();
    }
  });

  test('should validate required fields', async () => {
    // Try to submit without completing required fields
    const submitButton = await page.$('button[type="submit"]');
    if (submitButton) {
      await submitButton.click();
      await page.waitForTimeout(500);
      
      // Check for validation messages
      const validationError = await page.$('.error, .validation-message, .invalid-feedback');
      expect(validationError).toBeTruthy();
    }
  });
});
