const puppeteer = require('puppeteer');

describe('Budget Calculator - Browser E2E', () => {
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
    await page.goto(`${BASE_URL}/pages/calculator`, { waitUntil: 'networkidle0' });
  });

  afterEach(async () => {
    await page.close();
  });

  test('should load Budget Calculator page', async () => {
    const title = await page.title();
    expect(title).toContain('Calculator');
    
    const h1 = await page.$eval('h1', el => el.textContent);
    expect(h1).toContain('Budget Calculator');
  });

  test('should calculate budget when inputs provided', async () => {
    // Select country
    await page.waitForSelector('#country, select[name="country"]');
    await page.select('#country, select[name="country"]', 'CA');
    
    // Select purpose if available
    const purposeSelect = await page.$('#purpose, select[name="purpose"]');
    if (purposeSelect) {
      await page.select('#purpose, select[name="purpose"]', 'study');
    }
    
    // Wait for calculation or results
    await page.waitForTimeout(1000);
    
    // Check for results
    const results = await page.$('.calculator-results, .budget-breakdown, .total-cost');
    expect(results).toBeTruthy();
  });

  test('should show cost breakdown by category', async () => {
    // Trigger calculation
    await page.select('#country, select[name="country"]', 'CA');
    await page.waitForTimeout(1000);
    
    // Check for cost categories
    const categories = await page.$$('.cost-category, .budget-item');
    expect(categories.length).toBeGreaterThan(0);
  });

  test('should handle currency conversion', async () => {
    // Select country and get results
    await page.select('#country, select[name="country"]', 'CA');
    await page.waitForTimeout(1000);
    
    // Check for currency display
    const currencyElement = await page.$('.currency, .amount');
    if (currencyElement) {
      const text = await page.evaluate(el => el.textContent, currencyElement);
      expect(text).toMatch(/\$|CAD|NGN|€|£/);
    }
  });

  test('should update results when inputs change', async () => {
    // Initial calculation
    await page.select('#country, select[name="country"]', 'CA');
    await page.waitForTimeout(500);
    const firstResult = await page.$eval('.total-cost, .calculator-results', el => el.textContent);
    
    // Change country
    await page.select('#country, select[name="country"]', 'GB');
    await page.waitForTimeout(500);
    const secondResult = await page.$eval('.total-cost, .calculator-results', el => el.textContent);
    
    // Results should differ
    expect(firstResult).not.toBe(secondResult);
  });

  test('should handle missing data gracefully', async () => {
    // Select country with potentially incomplete data
    await page.select('#country, select[name="country"]', 'XX'); // Invalid or incomplete
    await page.waitForTimeout(500);
    
    // Should show error or fallback message
    const errorOrFallback = await page.$('.error, .no-data, .unavailable');
    expect(errorOrFallback).toBeTruthy();
  });
});
