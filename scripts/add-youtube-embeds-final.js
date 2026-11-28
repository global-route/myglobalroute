#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Extract video ID from YouTube URL
function extractVideoId(url) {
  if (!url) return null;
  // Handle youtu.be/ID format
  const youtubeMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (youtubeMatch) return youtubeMatch[1];
  
  // Handle youtube.com/watch?v=ID format
  const watchMatch = url.match(/v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  
  return null;
}

// Map of file paths to URLs (entries 71–89)
const embeds = [
  {
    file: 'content/blog/guides/work/new-zealand-working-holiday-visa-2026.md',
    url: 'https://youtu.be/6VtYjS6GAm8',
    title: 'New Zealand Working Holiday Visa'
  },
  {
    file: 'content/blog/guides/work/finland-work-permit-software-developers-2026.md',
    url: 'https://youtu.be/2LkFEm0Ie70',
    title: 'Finland Work Permit Software Developer'
  },
  {
    file: 'content/blog/guides/work/ireland-critical-skills-software-engineers-2026.md',
    url: 'https://youtu.be/7ecYcJ9mo9I',
    title: 'Ireland Critical Skills Software Engineers'
  },
  {
    file: 'content/blog/guides/work/ireland-working-holiday-authorisation-2026.md',
    url: 'https://youtu.be/Uh1rDQsTF4c',
    title: 'Ireland Working Holiday Authorisation'
  },
  {
    file: 'content/blog/guides/visas/schengen-visa-rejection-recovery-2026.md',
    url: 'https://youtu.be/43SZ_A0G1_o',
    title: 'Schengen Visa Rejection Recovery'
  },
  {
    file: 'content/blog/guides/visas/schengen-visa-financial-proof-nigeria-2026.md',
    url: 'https://youtu.be/oSOtNB1E1YM',
    title: 'Schengen Visa Financial Proof'
  },
  {
    file: 'content/blog/guides/tax/crs-explained-african-professionals-2026.md',
    url: 'https://youtu.be/ato1j1UaQLo',
    title: 'CRS Common Reporting Standard'
  },
  {
    file: 'content/blog/guides/tax/uae-second-residency-crs-nigeria-2026.md',
    url: 'https://youtu.be/ny4zjqu2VYw',
    title: 'UAE Second Residency CRS'
  },
  {
    file: 'content/blog/playbooks/student/daad-scholarships-nigeria-2026.md',
    url: 'https://youtu.be/pPzdzRXj7Bs',
    title: 'DAAD Scholarships'
  },
  {
    file: 'content/blog/playbooks/student/erasmus-mundus-scholarships-africa-2026.md',
    url: 'https://youtu.be/s-MfGPNOkAs',
    title: 'Erasmus Mundus Scholarships'
  },
  {
    file: 'content/blog/playbooks/student/commonwealth-scholarships-nigeria-2026.md',
    url: 'https://youtu.be/F2VkLmoLZuw',
    title: 'Commonwealth Scholarships'
  },
  {
    file: 'content/blog/playbooks/student/italy-dsu-need-blind-scholarship-2026.md',
    url: 'https://youtu.be/nPfWMrT_MR8',
    title: 'Italy DSU Need-Blind Scholarship'
  },
  {
    file: 'content/blog/playbooks/professional/canada-rcip-rural-immigration-2026.md',
    url: 'https://youtu.be/Od8lrIrwanM',
    title: 'Canada RCIP Rural Immigration'
  },
  {
    file: 'content/blog/playbooks/professional/canada-pnp-tech-streams-2026.md',
    url: 'https://youtu.be/D9Cmju4vj0w',
    title: 'Canada PNP Tech Streams'
  },
  {
    file: 'content/blog/playbooks/professional/canada-healthcare-nurses-pnp-2026.md',
    url: 'https://youtu.be/yXPP4eD01sA',
    title: 'Canada Healthcare Nurses PNP'
  },
  {
    file: 'content/blog/playbooks/professional/uk-innovator-founder-visa-2026.md',
    url: 'https://youtu.be/AD7K7AYoXBY',
    title: 'UK Innovator Founder Visa'
  },
  {
    file: 'content/blog/playbooks/professional/france-talent-passport-deep-dive-2026.md',
    url: 'https://youtu.be/eqho4X_CY7s',
    title: 'France Talent Passport'
  },
  {
    file: 'content/blog/playbooks/professional/portugal-d3-highly-qualified-2026.md',
    url: 'https://youtu.be/PyRNMLszfmM',
    title: 'Portugal D3 Highly Qualified'
  },
  {
    file: 'content/blog/playbooks/business/mauritius-global-business-licence-2026.md',
    url: 'https://youtu.be/GbN4wYL1kaQ',
    title: 'Mauritius Global Business Licence'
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
  const videoId = extractVideoId(item.url);
  if (!videoId) {
    console.log(`❌ INVALID URL: ${item.url}`);
    failed++;
    return;
  }
  
  if (addEmbedToFile(item.file, videoId, item.title)) {
    success++;
  } else {
    failed++;
  }
});

console.log(`\n📊 Summary: ${success} added, ${failed} failed`);
