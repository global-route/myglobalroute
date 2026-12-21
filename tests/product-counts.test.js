const fs = require('fs');
const path = require('path');
const { getProductCounts, renderProductCountTokens } = require('../src/data/product-counts');

const root = path.resolve(__dirname, '..');
const counts = getProductCounts(root);

function renderSource(relativePath) {
  const source = fs.readFileSync(path.join(root, relativePath), 'utf8');
  return renderProductCountTokens(source, counts);
}

describe('canonical product counts', () => {
  test('homepage counts match the country, pathway, evidence, and article sources', () => {
    const homepage = renderSource('src/index.html');

    expect(counts).toEqual({
      countryCount: 35,
      pathwayCount: 75,
      publishablePathwayCount: 65,
      researchRequiredPathwayCount: 10,
      evidenceRecordCount: 226,
      articleCount: 203,
      occupationDemandRecordCount: 106
    });
    expect(homepage).toContain(`${counts.countryCount} countries`);
    expect(homepage).toContain(`${counts.pathwayCount} pathways`);
    expect(homepage).toContain(`Filter ${counts.publishablePathwayCount} published pathways`);
    expect(homepage).toContain(`${counts.publishablePathwayCount} publishable pathways, ${counts.researchRequiredPathwayCount} research-required`);
    expect(homepage).not.toContain('Filter 75 evidence-gated pathways');
    expect(homepage).toContain(`${counts.evidenceRecordCount} evidence records`);
    expect(homepage).toContain(`${counts.articleCount} articles`);
    expect(homepage).toContain(`Browse ${counts.countryCount} countries`);
    expect(homepage).not.toMatch(/\b223 posts\b/);
  });

  test('About page displays all platform totals from canonical data', () => {
    const about = renderSource('src/pages/about.html');

    expect(about).toContain(`Organises ${counts.pathwayCount} migration pathways (${counts.publishablePathwayCount} publishable) across ${counts.countryCount} countries`);
    expect(about).toContain(`${counts.pathwayCount} pathways — ${counts.publishablePathwayCount} publishable, ${counts.researchRequiredPathwayCount} research-required`);
    expect(about).toContain(`${counts.evidenceRecordCount} evidence records`);
    expect(about).toContain(`${counts.articleCount} Markdown articles`);
    expect(about).toContain(`${counts.occupationDemandRecordCount} occupation demand records`);
    expect(about).not.toContain('223');
    expect(about).not.toContain('226+');
  });

  test('FAQ structured data and copy use the canonical country count', () => {
    const faq = renderSource('src/pages/faq.html');

    expect(faq).toContain(`across ${counts.countryCount} countries`);
    expect(faq).not.toContain('30 countries');
  });

  test('404 page uses published pathways and canonical country counts', () => {
    const notFound = renderSource('src/pages/404.html');

    expect(notFound).toContain(`filter ${counts.publishablePathwayCount} published pathways`);
    expect(notFound).toContain(`browse ${counts.countryCount} countries`);
    expect(notFound).not.toContain('59 evidence-gated pathways');
    expect(notFound).not.toContain('30 countries');
  });
});
