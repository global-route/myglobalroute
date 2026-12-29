const fs = require("fs");
const path = require("path");
const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");
const { getProductCounts, loadMigrationEvidence, renderProductCountTokens } = require("./src/data/product-counts");

module.exports = function(eleventyConfig) {
  // Public HTML references these assets from root-relative /css and /js URLs.
  // Map source directories explicitly so Eleventy does not publish them under /src/.
  eleventyConfig.addPassthroughCopy({ "src/css": "/css" });
  eleventyConfig.addPassthroughCopy({ "src/js": "/js" });
  eleventyConfig.addPassthroughCopy({ "public": "/" });
  eleventyConfig.addPassthroughCopy({ "src/index.html": "/index.html" });
  eleventyConfig.addPassthroughCopy({ "src/data": "/data" });
  eleventyConfig.addPassthroughCopy({ "src/pages": "/pages" });

  eleventyConfig.addGlobalData("migrationEvidence", () => loadMigrationEvidence(__dirname));

  eleventyConfig.on("eleventy.after", ({ directories }) => {
    const counts = getProductCounts(__dirname);
    const pages = {
      "index.html": ["countryCount", "pathwayCount", "publishablePathwayCount", "evidenceRecordCount", "articleCount"],
      "pages/about.html": ["countryCount", "pathwayCount", "publishablePathwayCount", "researchRequiredPathwayCount", "evidenceRecordCount", "articleCount", "occupationDemandRecordCount"],
      "pages/faq.html": ["countryCount"],
      "pages/404.html": ["countryCount", "publishablePathwayCount"],
      "pages/find-mypathway.html": ["pathwayCount", "publishablePathwayCount", "researchRequiredPathwayCount"]
    };

    for (const [relativePath, keys] of Object.entries(pages)) {
      const outputPath = path.join(__dirname, directories.output, relativePath);
      let html = fs.readFileSync(outputPath, "utf8");
      for (const key of keys) {
        if (!html.includes(`%%${key}%%`)) {
          throw new Error(`Missing product count token %%${key}%% in ${relativePath}`);
        }
      }
      html = renderProductCountTokens(html, counts);
      fs.writeFileSync(outputPath, html, "utf8");
    }
  });

  let markdownLibrary = markdownIt({ html: true, breaks: true, linkify: true }).use(markdownItAnchor);
  eleventyConfig.setLibrary("md", markdownLibrary);

  eleventyConfig.addCollection("blog", function(collectionApi) {
    return collectionApi.getFilteredByGlob("content/blog/**/*.md");
  });

  eleventyConfig.addFilter("readableDate", dateObj => new Date(dateObj).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric"
  }));
  eleventyConfig.addFilter("formatVersion", dateObj => {
    const d = new Date(dateObj);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    return `${y}.${m}`;
  });
  eleventyConfig.addFilter("readingTime", text => Math.ceil(text.split(/\s/g).length / 200));
  eleventyConfig.addFilter("excerpt", content => {
    const excerpt = content.substring(0, 200);
    return excerpt.substring(0, excerpt.lastIndexOf(" ")) + "...";
  });
  eleventyConfig.addFilter("filterByPathway", (records, pathwayId) => {
    if (!Array.isArray(records)) return [];
    return records.filter(record => record && record.pathwayId === pathwayId);
  });

  return {
    dir: {
      input: "content",
      output: "dist",
      includes: "../src/templates",
      data: "../src/data"
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
};
