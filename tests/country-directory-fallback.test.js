const fs = require('fs');
const path = require('path');
const nunjucks = require('nunjucks');
const countries = require('../src/data/countries.json');
const countryRouteTemplate = fs.readFileSync(
  path.join(__dirname, '../content/countries.njk'),
  'utf8'
).match(/^permalink:\s*"(.+)"$/m)[1];

const directoryTemplate = fs.readFileSync(
  path.join(__dirname, '../content/countries-directory.njk'),
  'utf8'
).replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');

describe('country directory server fallback', () => {
  test('renders one valid generated destination link for every canonical country', () => {
    const html = nunjucks.renderString(directoryTemplate, { countries });
    const fallback = html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
    const links = [...fallback.matchAll(/<li><a href="([^"]+)">([^<]+)<\/a><\/li>/g)];

    expect(links.map(([, href, name]) => [href, name])).toEqual(
      countries.countries.map(country => {
        const destination = countryRouteTemplate
          .replace('{{ country.id }}', country.id)
          .replace(/index\.html$/, '');
        return [`/${destination}`, country.name];
      })
    );
    expect(html).toContain(`<strong>${countries.countries.length}-country directory:</strong>`);
    expect(html).toContain(`<title>${countries.countries.length}-Country Directory | MyPathway2Global</title>`);
    expect(html).toContain(`<span class="page-header-badge">${countries.countries.length} Countries</span>`);
  });
});
