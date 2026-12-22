const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadCalculatorModule() {
  const code = fs.readFileSync(path.join(__dirname, '../src/js/calculator.js'), 'utf8');
  return vm.runInNewContext(`${code}\nCalculatorModule;`, { Number, String, Math, Boolean, Error, Date });
}

describe('CalculatorModule', () => {
  const calc = loadCalculatorModule();

  test('converts supported currencies to USD and rejects unsupported ones', () => {
    expect(calc.convertToUSD(100, 'USD')).toBe(100);
    expect(calc.convertToUSD(1000, 'EUR')).toBeCloseTo(1080);
    expect(calc.convertToUSD(1000, 'gbp')).toBeCloseTo(1270);
    expect(calc.convertToUSD(-50, 'USD')).toBe(0);
    expect(calc.convertToUSD('not-a-number', 'USD')).toBe(0);
    expect(() => calc.convertToUSD(100, 'XYZ')).toThrow('Unsupported currency: XYZ');
  });

  test('hasPublishableCost requires publishable status, positive total, and currency', () => {
    expect(calc.hasPublishableCost({
      dataStatus: 'publishable',
      trueCost: { total: 12000, currency: 'EUR' }
    })).toBe(true);

    expect(calc.hasPublishableCost({
      dataStatus: 'research_required',
      trueCost: { total: 12000, currency: 'EUR' }
    })).toBe(false);

    expect(calc.hasPublishableCost({
      dataStatus: 'publishable',
      trueCost: { total: 0, currency: 'EUR' }
    })).toBe(false);

    expect(calc.hasPublishableCost({
      dataStatus: 'publishable',
      trueCost: { total: 12000 }
    })).toBe(false);
  });

  test('calculateAffordability classifies Affordable, Tight Budget, Not Affordable, and Insufficient Data', () => {
    const cost = { total: 10000, currency: 'USD' };
    expect(calc.calculateAffordability(12000, cost)).toEqual({
      affordable: true,
      percentage: 100,
      shortfall: 0,
      rating: 'Affordable'
    });

    expect(calc.calculateAffordability(8500, cost)).toEqual({
      affordable: true,
      percentage: 85,
      shortfall: 1500,
      rating: 'Tight Budget'
    });

    expect(calc.calculateAffordability(5000, cost)).toEqual({
      affordable: false,
      percentage: 50,
      shortfall: 5000,
      rating: 'Not Affordable'
    });

    expect(calc.calculateAffordability(-1, cost).rating).toBe('Insufficient Data');
    expect(calc.calculateAffordability(5000, { total: 0, currency: 'USD' }).rating).toBe('Insufficient Data');
  });

  test('getRecommendedCountries filters non-publishable and unaffordable countries and sorts by USD cost', () => {
    const countries = [
      { id: 'DE', dataStatus: 'publishable', sweetSpot: 'Study', category: ['europe'], trueCost: { total: 12000, currency: 'EUR' } },
      { id: 'CA', dataStatus: 'publishable', sweetSpot: 'Work', category: ['north-america'], trueCost: { total: 10000, currency: 'USD' } },
      { id: 'US', dataStatus: 'research_required', sweetSpot: 'Study', category: ['north-america'], trueCost: { total: 5000, currency: 'USD' } },
      { id: 'GB', dataStatus: 'publishable', sweetSpot: 'Study', category: ['europe'], trueCost: { total: 30000, currency: 'GBP' } }
    ];

    const recs = calc.getRecommendedCountries(countries, 14000);
    expect(recs.map(c => c.id)).toEqual(['CA', 'DE']);

    const europeStudy = calc.getRecommendedCountries(countries, 14000, { category: 'Study', region: 'europe' });
    expect(europeStudy.map(c => c.id)).toEqual(['DE']);
  });

  test('generateSavingsPlan accounts for expenses and infeasible monthly savings', () => {
    const alreadySaved = calc.generateSavingsPlan(10000, 12000, 1000, 500);
    expect(alreadySaved.feasible).toBe(true);
    expect(alreadySaved.monthsNeeded).toBe(0);

    const infeasible = calc.generateSavingsPlan(10000, 2000, 1000, 1200);
    expect(infeasible.feasible).toBe(false);
    expect(infeasible.monthsNeeded).toBe(Infinity);
    expect(infeasible.targetDate).toBeNull();

    const plan = calc.generateSavingsPlan(10000, 2000, 2500, 500);
    expect(plan.feasible).toBe(true);
    expect(plan.remainingAmount).toBe(8000);
    expect(plan.monthlyTarget).toBe(2000);
    expect(plan.monthsNeeded).toBe(4);
  });

  test('calculateTimeline, getCostBreakdown, and getAffordabilityIndex behave deterministically', () => {
    expect(calc.calculateTimeline({ timeline: '3-6 months' })).toEqual({ minMonths: 3, maxMonths: 6, recommended: 8 });
    expect(calc.calculateTimeline({})).toEqual({ minMonths: 0, maxMonths: 12, recommended: 15 });

    const breakdown = calc.getCostBreakdown({ trueCost: { total: 10000, tuition: 2000, blockedAccount: 7000, fees: 1000 } });
    expect(breakdown.breakdown).toEqual([
      { label: 'Tuition', amount: 2000, percentage: '20.0' },
      { label: 'Blocked Account', amount: 7000, percentage: '70.0' },
      { label: 'Fees', amount: 1000, percentage: '10.0' }
    ]);

    expect(calc.getAffordabilityIndex({ dataStatus: 'research_required', trueCost: { total: 4000, currency: 'USD' } })).toBeNull();
    expect(calc.getAffordabilityIndex({ dataStatus: 'publishable', trueCost: { total: 4000, currency: 'USD' } })).toBe(10);
    expect(calc.getAffordabilityIndex({ dataStatus: 'publishable', trueCost: { total: 70000, currency: 'USD' } })).toBe(1);
  });

  test('getCostBreakdown preserves missing values instead of rendering them as zero', () => {
    const missing = calc.getCostBreakdown({ trueCost: { total: 10000, tuition: null, blockedAccount: 7000 } });
    expect(missing.total).toBe(10000);
    expect(missing.breakdown).toEqual([
      { label: 'Tuition', amount: null, percentage: null },
      { label: 'Blocked Account', amount: 7000, percentage: '70.0' },
      { label: 'Fees', amount: null, percentage: null }
    ]);

    const zero = calc.getCostBreakdown({ trueCost: { total: 10000, tuition: 0, blockedAccount: 7000, fees: 3000 } });
    expect(zero.breakdown[0]).toEqual({ label: 'Tuition', amount: 0, percentage: '0.0' });
  });
});
