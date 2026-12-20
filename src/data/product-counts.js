const fs = require("fs");
const path = require("path");

function loadMigrationEvidence(projectRoot) {
  const evidenceDir = path.join(projectRoot, "src", "data", "evidence");
  const records = [];
  const primaryPath = path.join(evidenceDir, "primary-source-verified.json");
  if (fs.existsSync(primaryPath)) {
    const primary = JSON.parse(fs.readFileSync(primaryPath, "utf8"));
    records.push(...(primary.records || []));
  }
  const addendaDir = path.join(evidenceDir, "addenda");
  if (fs.existsSync(addendaDir)) {
    for (const filename of fs.readdirSync(addendaDir).filter(name => name.endsWith(".json")).sort()) {
      const addendum = JSON.parse(fs.readFileSync(path.join(addendaDir, filename), "utf8"));
      records.push(...(addendum.records || []));
    }
  }
  return { records };
}

function countMarkdownArticles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).reduce((count, entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return count + countMarkdownArticles(entryPath);
    return count + (entry.isFile() && entry.name.endsWith(".md") ? 1 : 0);
  }, 0);
}

function getProductCounts(projectRoot = path.resolve(__dirname, "..", "..")) {
  const countries = JSON.parse(fs.readFileSync(path.join(projectRoot, "src", "data", "countries.json"), "utf8"));
  const pathways = JSON.parse(fs.readFileSync(path.join(projectRoot, "src", "data", "pathways.json"), "utf8"));
  const occupationDemand = JSON.parse(fs.readFileSync(path.join(projectRoot, "src", "data", "occupation-demand.json"), "utf8"));
  const records = pathways.pathways || [];

  return {
    countryCount: (countries.countries || []).length,
    pathwayCount: records.length,
    publishablePathwayCount: records.filter(pathway => pathway.status === "publishable").length,
    researchRequiredPathwayCount: records.filter(pathway => pathway.status === "research_required").length,
    evidenceRecordCount: loadMigrationEvidence(projectRoot).records.length,
    articleCount: countMarkdownArticles(path.join(projectRoot, "content", "blog")),
    occupationDemandRecordCount: (occupationDemand.records || []).length
  };
}

function renderProductCountTokens(html, counts) {
  return html.replace(/%%([A-Za-z]+)%%/g, (token, key) => {
    if (!Object.prototype.hasOwnProperty.call(counts, key)) {
      throw new Error(`Unknown product count token: ${token}`);
    }
    return String(counts[key]);
  });
}

module.exports = { getProductCounts, loadMigrationEvidence, renderProductCountTokens };
