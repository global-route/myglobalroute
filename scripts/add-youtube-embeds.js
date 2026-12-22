#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Map of file paths to video IDs (entries 33–70, excluding 31-32 which are already done)
const embeds = [
  {
    file: 'content/blog/country-audits/qatar/qatar-visa-from-nigeria-2026.md',
    videoId: 'zET7Q0grLS4',
    title: 'Qatar Work Visa'
  },
  {
    file: 'content/blog/country-audits/singapore/singapore-visa-from-nigeria-2026.md',
    videoId: 'aeTVJ0r42L0',
    title: 'Singapore Employment Pass'
  },
  {
    file: 'content/blog/country-audits/finland/finland-visa-from-nigeria-2026.md',
    videoId: '2LkFEm0Ie70',
    title: 'Finland Work Permit'
  },
  {
    file: 'content/blog/country-audits/sweden/sweden-visa-from-nigeria-2026.md',
    videoId: '0Pg2PNY7Kjg',
    title: 'Sweden Work Permit'
  },
  {
    file: 'content/blog/country-audits/norway/norway-visa-from-nigeria-2026.md',
    videoId: 'T3RhLEwGUoQ',
    title: 'Norway Work Permit'
  },
  {
    file: 'content/blog/country-audits/switzerland/switzerland-visa-from-nigeria-2026.md',
    videoId: '38l0BP-U0BQ',
    title: 'Switzerland Work Permit'
  },
  {
    file: 'content/blog/country-audits/poland/poland-visa-from-nigeria-2026.md',
    videoId: '6uRWGmlvMOk',
    title: 'Poland Work Visa'
  },
  {
    file: 'content/blog/country-audits/bulgaria/bulgaria-visa-from-nigeria-2026.md',
    videoId: '-J2QbpE-d0c',
    title: 'Bulgaria Study Visa'
  },
  {
    file: 'content/blog/country-audits/croatia/croatia-visa-from-nigeria-2026.md',
    videoId: 'Patsti8xAQc',
    title: 'Croatia Study Visa'
  },
  {
    file: 'content/blog/country-audits/hungary/hungary-visa-from-nigeria-2026.md',
    videoId: 'IckJ8UoV9jc',
    title: 'Hungary Student Visa'
  },
  {
    file: 'content/blog/country-audits/czechia/czechia-visa-from-nigeria-2026.md',
    videoId: 'Z7_tGgf1eKk',
    title: 'Czech Republic Work Visa'
  },
  {
    file: 'content/blog/country-audits/lithuania/lithuania-visa-from-nigeria-2026.md',
    videoId: 'CPSswPLrF4E',
    title: 'Lithuania Work Permit'
  },
  {
    file: 'content/blog/country-audits/luxembourg/luxembourg-visa-from-nigeria-2026.md',
    videoId: '2ZXsbJkRqgk',
    title: 'Luxembourg Work Permit'
  },
  {
    file: 'content/blog/country-audits/malta/malta-visa-from-nigeria-2026.md',
    videoId: '040IPafpNZU',
    title: 'Malta Work Permit'
  },
  {
    file: 'content/blog/country-audits/iceland/iceland-visa-from-nigeria-2026.md',
    videoId: 'KkphIuPtpj0',
    title: 'Iceland Work Permit'
  },
  {
    file: 'content/blog/country-audits/china/china-visa-from-nigeria-2026.md',
    videoId: 'YSN2nrRpZP4',
    title: 'China Student Visa'
  },
  {
    file: 'content/blog/country-audits/oman/oman-visa-from-nigeria-2026.md',
    videoId: '5AxriiQ8M3c',
    title: 'Oman Work Visa'
  },
  {
    file: 'content/blog/country-audits/mauritius/mauritius-visa-from-nigeria-2026.md',
    videoId: '5AxriiQ8M3c',
    title: 'Mauritius Premium Visa'
  },
  {
    file: 'content/blog/country-audits/rwanda/rwanda-visa-from-nigeria-2026.md',
    videoId: 'rn1xhyFC660',
    title: 'Rwanda Work Permit'
  },
  {
    file: 'content/blog/country-audits/kenya/kenya-visa-from-nigeria-2026.md',
    videoId: '1M8bd2C-KkA',
    title: 'Kenya Work Permit'
  },
  {
    file: 'content/blog/country-audits/ghana/ghana-visa-from-nigeria-2026.md',
    videoId: 'engqoFQPv9M',
    title: 'Ghana Work Permit'
  },
  {
    file: 'content/blog/country-audits/south-africa/south-africa-visa-from-nigeria-2026.md',
    videoId: '9OPjL-5TAGA',
    title: 'South Africa Critical Skills Visa'
  },
  {
    file: 'content/blog/country-audits/namibia/namibia-visa-from-nigeria-2026.md',
    videoId: '9OPjL-5TAGA',
    title: 'Namibia Digital Nomad Visa'
  },
  {
    file: 'content/blog/country-audits/cape-verde/cape-verde-visa-from-nigeria-2026.md',
    videoId: 'Bh5X4-LVKGQ',
    title: 'Cape Verde Remote Work Visa'
  },
  {
    file: 'content/blog/country-audits/guyana/guyana-visa-from-nigeria-2026.md',
    videoId: '8PNV4w4c1Sc',
    title: 'Guyana Work Permit'
  },
  {
    file: 'content/blog/country-audits/antigua-barbuda/antigua-barbuda-visa-from-nigeria-2026.md',
    videoId: '4czSMgJyuks',
    title: 'Antigua Barbuda Citizenship by Investment'
  },
  {
    file: 'content/blog/guides/work/qatar-work-visa-reality-check-2026.md',
    videoId: 'xKi-neqPdfE',
    title: 'Qatar Work Visa Reality Check'
  },
  {
    file: 'content/blog/guides/work/how-to-spot-fake-travel-agent-nigeria-2026.md',
    videoId: 'qiZ2pw-1Wv4',
    title: 'How to Spot Fake Travel Agent'
  },
  {
    file: 'content/blog/guides/work/kafala-reform-tracker-2026.md',
    videoId: 'hpMMQR048aA',
    title: 'Kafala Reform Tracker'
  },
  {
    file: 'content/blog/guides/work/ireland-nursing-visa-nmbi-registration-2026.md',
    videoId: 'QPV9dO4JAJI',
    title: 'Ireland Nursing Visa NMBI'
  },
  {
    file: 'content/blog/guides/work/germany-care-work-visa-pflegekrafte-2026.md',
    videoId: 'b0-acEfkqH8',
    title: 'Germany Care Work Visa'
  },
  {
    file: 'content/blog/guides/work/singapore-employment-pass-compass-guide-2026.md',
    videoId: 'poOlhwY-594',
    title: 'Singapore Employment Pass Guide'
  },
  {
    file: 'content/blog/guides/visas/schengen-visa-rejection-recovery-2026.md',
    videoId: '43SZ_A0G1_o',
    title: 'Schengen Visa Rejection Recovery'
  },
  {
    file: 'content/blog/guides/visas/schengen-visa-financial-proof-nigeria-2026.md',
    videoId: 'RwDxC_K9QVQ',
    title: 'Schengen Visa Financial Proof'
  },
  {
    file: 'content/blog/guides/work/germany-ausbildung-nigerians-honest-guide-2026.md',
    videoId: 'H72Axg2A_tY',
    title: 'Germany Ausbildung Vocational Training'
  },
  {
    file: 'content/blog/guides/work/netherlands-highly-skilled-migrant-visa-2026.md',
    videoId: 'r37Z217WhIg',
    title: 'Netherlands Highly Skilled Migrant Visa'
  },
  {
    file: 'content/blog/guides/work/uk-shortage-occupations-immigration-salary-list-2026.md',
    videoId: 'gV5w2wyYYSI',
    title: 'UK Shortage Occupations List'
  },
  {
    file: 'content/blog/guides/work/australia-working-holiday-visa-2026.md',
    videoId: 'MymHxm5J4pM',
    title: 'Australia Working Holiday Visa'
  },
  {
    file: 'content/blog/guides/work/new-zealand-working-holiday-visa-2026.md',
    videoId: 'zIw2_AkdzCQ',
    title: 'New Zealand Working Holiday Visa'
  },
  {
    file: 'content/blog/guides/work/finland-work-permit-software-developers-2026.md',
    videoId: 'S-IXu909M3w',
    title: 'Finland Work Permit Software Developer'
  },
  {
    file: 'content/blog/guides/work/ireland-critical-skills-software-engineers-2026.md',
    videoId: '7Y_tcs2_pf8',
    title: 'Ireland Critical Skills Software Engineers'
  },
  {
    file: 'content/blog/guides/work/ireland-working-holiday-authorisation-2026.md',
    videoId: '586rrBBR7uI',
    title: 'Ireland Working Holiday Authorisation'
  }
];

const embedTemplate = (videoId, title) => 
  `<div class="video-embed">
<iframe width="560" height="315" src="https://www.youtube.com/embed/${videoId}" title="${title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

`;

function addEmbedToFile(filePath, videoId, title) {
  const fullPath = path.join(__dirname, '..', filePath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`❌ NOT FOUND: ${filePath}`);
    return false;
  }

  let content = fs.readFileSync(fullPath, 'utf-8');
  
  // Find the first ## heading and insert embed after preceding paragraph
  const headingMatch = content.match(/\n## /);
  if (!headingMatch) {
    console.log(`⚠️  NO HEADING FOUND: ${filePath}`);
    return false;
  }

  // Insert embed before the first ## heading
  const position = headingMatch.index;
  const embed = embedTemplate(videoId, title);
  
  const updatedContent = content.slice(0, position) + '\n' + embed + content.slice(position);
  
  fs.writeFileSync(fullPath, updatedContent, 'utf-8');
  console.log(`✅ ADDED: ${filePath}`);
  return true;
}

let success = 0;
let failed = 0;

embeds.forEach((item) => {
  if (addEmbedToFile(item.file, item.videoId, item.title)) {
    success++;
  } else {
    failed++;
  }
});

console.log(`\n📊 Summary: ${success} added, ${failed} failed`);
