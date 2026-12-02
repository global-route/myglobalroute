#!/usr/bin/env node
/**
 * generate-post-images.js
 * Renders branded post image cards (1200x630) for all blog posts.
 * Usage:
 *   node scripts/generate-post-images.js --all
 *   node scripts/generate-post-images.js --slug canada-express-entry-2026.jpg
 */
const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '../public/assets/blog');
const W = 1200, H = 630;

// Brand tokens
const NAVY    = '#10316b';
const AMBER   = '#ffc947';
const WHITE   = '#ffffff';
const W50     = 'rgba(255,255,255,0.50)';
const W45     = 'rgba(255,255,255,0.45)';
const W12     = 'rgba(255,255,255,0.12)';
const A15     = 'rgba(255,201,71,0.15)';
const A08     = 'rgba(255,201,71,0.08)';

// Category -> accent colour mapping
const CAT_COLOR = {
  'Country Audits':        '#3b82f6',
  'Professional Playbooks':'#10b981',
  'Student Playbooks':     '#8b5cf6',
  'Business Playbooks':    '#f59e0b',
  'Case Studies':          '#ef4444',
  'Guides':                '#06b6d4',
  'Guides — Work':         '#06b6d4',
  'Guides — Study':        '#8b5cf6',
  'Guides — Mobility':     '#3b82f6',
  'Guides — Business':     '#f59e0b',
  'Guides — Safety':       '#ef4444',
  'Policy Updates':        '#f97316',
};

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCard(card) {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, W, H);

  // Category accent bar (left edge)
  const accent = CAT_COLOR[card.category] || AMBER;
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 6, H);

  // Geometric arcs top-right
  ctx.save();
  ctx.strokeStyle = A15;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(W + 160, -160, 480, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = A08;
  ctx.beginPath();
  ctx.arc(W + 100, -100, 320, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Wordmark
  ctx.font = '600 16px Helvetica, Arial, sans-serif';
  ctx.fillStyle = W50;
  ctx.fillText('MyPathway', 72, 60);
  const mw = ctx.measureText('MyPathway').width;
  ctx.fillStyle = AMBER;
  ctx.fillText('2', 72 + mw, 60);
  ctx.fillStyle = W50;
  ctx.fillText('Global', 72 + mw + ctx.measureText('2').width, 60);

  // Category pill
  ctx.fillStyle = accent;
  ctx.fillRect(72, 80, 28, 2);
  ctx.font = '700 11px Helvetica, Arial, sans-serif';
  ctx.fillStyle = accent;
  ctx.fillText(card.category.toUpperCase(), 108, 82);

  // Headline — large, wraps at 900px, amber on first line
  ctx.font = '800 54px Helvetica, Arial, sans-serif';
  const lines = wrapText(ctx, card.title, 900);
  let hy = 200;
  lines.slice(0, 3).forEach((line, i) => {
    ctx.fillStyle = i === 0 ? WHITE : (i === 1 ? AMBER : WHITE);
    ctx.fillText(line, 72, hy);
    hy += 68;
  });

  // Excerpt — smaller, wraps at 900px
  ctx.font = '400 20px Helvetica, Arial, sans-serif';
  ctx.fillStyle = W50;
  const exLines = wrapText(ctx, card.excerpt, 900);
  let ey = hy + 20;
  exLines.slice(0, 2).forEach(line => {
    ctx.fillText(line, 72, ey);
    ey += 30;
  });

  // Bottom stat strip
  const stripBase = H - 48;
  let sx = 72;

  // Read time
  ctx.font = '800 26px Helvetica, Arial, sans-serif';
  ctx.fillStyle = AMBER;
  ctx.fillText(card.readTime || '8 min', sx, stripBase - 16);
  ctx.font = '400 11px Helvetica, Arial, sans-serif';
  ctx.fillStyle = W45;
  ctx.fillText('READ TIME', sx, stripBase);
  sx += 120;

  // Divider
  ctx.fillStyle = W12;
  ctx.fillRect(sx, stripBase - 36, 1, 36);
  sx += 40;

  // Evidence status
  ctx.font = '800 26px Helvetica, Arial, sans-serif';
  ctx.fillStyle = AMBER;
  ctx.fillText(card.evidenceStatus === 'verified' ? '✓ Verified' : 'Reviewed', sx, stripBase - 16);
  ctx.font = '400 11px Helvetica, Arial, sans-serif';
  ctx.fillStyle = W45;
  ctx.fillText('EVIDENCE STATUS', sx, stripBase);
  sx += 200;

  // Divider
  ctx.fillStyle = W12;
  ctx.fillRect(sx, stripBase - 36, 1, 36);
  sx += 40;

  // Source authority
  if (card.sourceAuthority) {
    ctx.font = '800 18px Helvetica, Arial, sans-serif';
    ctx.fillStyle = AMBER;
    ctx.fillText(card.sourceAuthority.slice(0, 32), sx, stripBase - 16);
    ctx.font = '400 11px Helvetica, Arial, sans-serif';
    ctx.fillStyle = W45;
    ctx.fillText('OFFICIAL SOURCE', sx, stripBase);
  }

  // Domain bottom-right
  ctx.font = '400 13px Helvetica, Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  const domain = 'mypathway2global.org.uk';
  const dw = ctx.measureText(domain).width;
  ctx.fillText(domain, W - 72 - dw, stripBase);

  return canvas;
}

function save(card) {
  const canvas = drawCard(card);
  const buf = canvas.toBuffer('image/jpeg', { quality: 0.92 });
  fs.writeFileSync(path.join(OUT, card.file), buf);
  process.stdout.write('.');
}


const CARDS = [
// ── Case Studies ─────────────────────────────────────────────────────────────
{ file:'real-budget-breakdown-nigeria-to-germany-via-chanc.jpg', category:'Case Studies', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Real Budget: Nigeria to Germany via Chancenkarte', excerpt:'EUR 2,254 out-of-pocket + EUR 11,208 blocked account. Every cost from first German lesson to first month in Frankfurt.' },
{ file:'real-budget-breakdown-nigeria-to-uae-for-construct.jpg', category:'Case Studies', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Real Budget: Nigeria to UAE for Construction & Healthcare Workers', excerpt:'Full cost breakdown for the UAE work visa route — visa fees, medical, flights, first month costs.' },
{ file:'visa-rejection-patterns-2026.jpg', category:'Case Studies', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Official refusal notice language',
  title:'Why African Visa Applications Get Rejected: 5 Documented Patterns', excerpt:'Analysis of documented rejection patterns across Schengen, UK, Canada and Australia from official refusal notices.' },
{ file:'visa-rejection-recovery--what-changed-after-refusa.jpg', category:'Case Studies', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Visa Rejection Recovery — What Changed After Refusal', excerpt:'How to reapply after a visa refusal. What to change, what to keep, and what the refusal notice is actually telling you.' },
{ file:'chisom-canada-success.jpg', category:'Case Studies', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Chisom: Nigeria to Canada — Real ₦11.4M Budget Breakdown', excerpt:'A Nigerian software engineer\'s complete Express Entry journey. Every cost documented — no invented figures.' },

// ── Country Audits ────────────────────────────────────────────────────────────
{ file:'antigua-and-barbuda-visa-from-nigeria-2026--what-t.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Antigua Immigration Dept',
  title:'Antigua & Barbuda Visa from Nigeria 2026', excerpt:'What the job-on-arrival offers actually mean. Safety framing, real permit requirements and what agents misrepresent.' },
{ file:'australia-visa-from-nigeria-the-2026-reality-check.jpg', category:'Country Audits', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'Dept of Home Affairs AU',
  title:'Australia Visa from Nigeria: The 2026 Reality Check', excerpt:'Student visa, skilled migration and working holiday routes. What the process actually requires from Nigerian applicants.' },
{ file:'austria-visa-from-nigeria-2026-red-white-red-card-.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Austrian Federal Ministry',
  title:'Austria Visa from Nigeria 2026: Red-White-Red Card & Study Visa', excerpt:'RWR Card 55-point system, EUR 1,217/month study funds requirement. What each route actually requires.' },
{ file:'bulgaria-study-visa-for-nigerians-2026--real-costs.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Bulgarian Ministry of Interior',
  title:'Bulgaria Study Visa for Nigerians 2026 — Real Costs, Schengen Rights', excerpt:'Bulgaria joined Schengen in January 2025. Tuition from EUR 2,000/year. What to verify before applying.' },
{ file:'canada-visa-from-nigeria-the-2026-complete-guide.jpg', category:'Country Audits', readTime:'14 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Canada Visa from Nigeria: The 2026 Complete Guide', excerpt:'Study permit, Express Entry, PNP and visitor visa. What each route requires and what the process actually looks like.' },
{ file:'cape-verde-visa-from-nigeria-2026-remote-work-visa.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'SMEX Cape Verde',
  title:'Cape Verde Visa from Nigeria 2026: Remote Work Visa & Living Costs', excerpt:'Remote work visa, tourist visa and what living in Cape Verde actually costs for African digital nomads.' },
{ file:'china-visa-from-nigeria-2026-student-visa-csc-scho.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Chinese NIA / CSC',
  title:'China Visa from Nigeria 2026: Student Visa, CSC Scholarship & Work Visa', excerpt:'X1 student visa, CSC scholarship (CNY 3,500/month) and work visa reality for Nigerian applicants.' },
{ file:'croatia-study-visa-2026--rit-university-schengen-r.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Croatian Ministry of Interior',
  title:'Croatia 2026 — Schengen Rights, RIT University & the Debt Trap Warning', excerpt:'Croatia joined Schengen in January 2023. RIT Croatia is not a dual EU/USA certificate. Debt trap warning.' },
{ file:'czechia-visa-from-nigeria-2026-study-and-employee-.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Czech Ministry of Interior',
  title:'Czechia Visa from Nigeria 2026: Study & Employee Card Work Permit', excerpt:'Study permit and Employee Card work permit. What the Czech immigration system actually requires.' },
{ file:'finland-visa-from-nigeria-2026-study-permit-and-wo.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Finnish Immigration Service',
  title:'Finland Visa from Nigeria 2026: Study Permit & Work Permit Guide', excerpt:'Study permit and work permit routes. What Migri requires and what the process looks like from Nigeria.' },
{ file:'france-visa-from-nigeria-the-2026-reality-check.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'france-visas.gouv.fr',
  title:'France Visa from Nigeria: The 2026 Reality Check', excerpt:'Student visa via Campus France, Talent Passport and long-stay visa. What the consulate actually requires.' },
{ file:'germany-visa-2026.jpg', category:'Country Audits', readTime:'14 min', evidenceStatus:'verified', sourceAuthority:'Federal Foreign Office Germany',
  title:'Germany Visa from Nigeria: The 2026 Reality Check', excerpt:'Zero tuition, EUR 11,208 blocked account, 18-month job search visa. What the process actually requires.' },
{ file:'ghana-visa-from-nigeria-2026-right-of-abode-work-p.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Ghana Immigration Service',
  title:'Ghana Visa from Nigeria 2026: Right of Abode, Work Permit & GIPC', excerpt:'Right of Abode for diaspora, work permit and GIPC investor permit. What each route requires.' },
{ file:'guyana-2-year-freelance-work-visa-2026--the-comple.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Guyana Immigration Dept',
  title:'Guyana 2-Year Freelance Work Visa 2026 — The Complete Guide', excerpt:'2-year freelance permit, USD 3,000–10,000/month income potential. What the permit actually requires.' },
{ file:'hungary-visa-from-nigeria-2026-study-and-work-resi.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Hungarian NDGAP',
  title:'Hungary Visa from Nigeria 2026: Study & Work Residence Permit', excerpt:'Study permit and work residence permit. What Hungary\'s immigration system requires from Nigerian applicants.' },
{ file:'iceland-visa-from-nigeria-2026-study-work-and-the-.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Directorate of Immigration IS',
  title:'Iceland Visa from Nigeria 2026: Study, Work & the High Cost Reality', excerpt:'Work permit and study permit. EUR 1,500–2,000/month living costs. What Iceland actually requires.' },
{ file:'ireland-visa-from-nigeria-the-2026-reality-check.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Irish Immigration Service',
  title:'Ireland Visa from Nigeria: The 2026 Reality Check', excerpt:'Critical Skills EUR 38,000, Stamp 4 after 2 years. Study and work routes from official sources.' },
{ file:'italy-visa-from-nigeria-study-work-and-dsu-scholar.jpg', category:'Country Audits', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'Italian Ministry of Interior',
  title:'Italy Visa from Nigeria: Study, Work & DSU Scholarship Guide 2026', excerpt:'Decreto Flussi work quota, DSU scholarship and student visa. What the Italian system actually requires.' },
{ file:'japan-visa-from-nigeria-2026-student-visa-mext-sch.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Japanese Ministry of Foreign Affairs',
  title:'Japan Visa from Nigeria 2026: Student Visa, MEXT Scholarship & Engineer Visa', excerpt:'MEXT JPY 117,000/month, Engineer visa and student visa. What Japan\'s immigration system requires.' },
{ file:'kenya-visa-from-nigeria-2026-work-permit-special-p.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Kenya DHS',
  title:'Kenya Visa from Nigeria 2026: Work Permit, Special Pass & East Africa Hub', excerpt:'Work permit, Special Pass and GIPC investor routes. Kenya as an East Africa business hub.' },
{ file:'lithuania-visa-from-nigeria-2026-study-work-and-th.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Lithuanian Migration Dept',
  title:'Lithuania Visa from Nigeria 2026: Study, Work & EU Blue Card Route', excerpt:'EU Blue Card EUR 19,572 threshold, study permit and work permit. What Lithuania requires.' },
{ file:'luxembourg-visa-from-nigeria-2026-study-and-work-a.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Guichet.lu Luxembourg',
  title:'Luxembourg Visa from Nigeria 2026: Study & Work Authorisation Guide', excerpt:'Work authorisation and study permit. What Luxembourg\'s immigration system requires from Nigerian applicants.' },
{ file:'malta-visa-from-nigeria-2026-study-and-single-perm.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Identità Malta',
  title:'Malta Visa from Nigeria 2026: Study & Single Permit Work Guide', excerpt:'Single Permit for work and study permit. What Malta\'s Identità agency requires.' },
{ file:'mauritius-visa-from-nigeria-2026-premium-visa-occu.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'EDB Mauritius',
  title:'Mauritius Visa from Nigeria 2026: Premium Visa, Occupation Permit & GBL', excerpt:'Six distinct routes. Premium Visa for remote workers, Occupation Permit, Global Business Licence.' },
{ file:'namibia-visa-from-nigeria-2026-digital-nomad-visa-.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Namibia Ministry of Home Affairs',
  title:'Namibia Visa from Nigeria 2026: Digital Nomad Visa & Work Permit', excerpt:'Digital Nomad Visa, work permit and Southern Africa gateway. USD 2,000/month income threshold.' },
{ file:'netherlands-visa-from-nigeria-the-2026-reality-che.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'IND Netherlands',
  title:'Netherlands Visa from Nigeria: The 2026 Reality Check', excerpt:'Highly Skilled Migrant, Orientation Year and startup visa. What the IND actually requires.' },
{ file:'new-zealand-visa-from-nigeria-2026-student-visa-ae.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Immigration New Zealand',
  title:'New Zealand Visa from Nigeria 2026: Student Visa, AEWV & Skilled Migrant', excerpt:'SMC direct residence, NZD 20,000 student funds, AEWV work visa. What INZ requires.' },
{ file:'norway-visa-from-nigeria-2026-study-permit-and-ski.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'UDI Norway',
  title:'Norway Visa from Nigeria 2026: Study Permit & Skilled Worker Permit', excerpt:'Free university tuition, skilled worker permit. What UDI Norway requires from Nigerian applicants.' },
{ file:'oman-visa-from-nigeria-2026-work-visa-freelance-pe.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'mol.gov.om Oman',
  title:'Oman Visa from Nigeria 2026: Work Visa, Freelance Permit & What Agents Get Wrong', excerpt:'OMR 150–350/month salary range, freelance permit. What agents misrepresent about Oman work routes.' },
{ file:'paraguay-visa-from-nigeria-2026--residency-tax-and.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'SUACE Paraguay',
  title:'Paraguay Visa from Nigeria 2026 — Residency, Tax & Business Routes', excerpt:'Territorial tax system, SUACE investor pass and residency. What Paraguay actually requires.' },
{ file:'poland-visa-from-nigeria-2026-study-work-and-the-e.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'UDSC Poland',
  title:'Poland Visa from Nigeria 2026: Study, Work & the Employee Card Explained', excerpt:'EUR 1,000/year tuition, Employee Card work permit. What Poland\'s UDSC requires.' },
{ file:'portugal-visa-from-nigeria-study-digital-nomad-and.jpg', category:'Country Audits', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'AIMA Portugal',
  title:'Portugal Visa from Nigeria: Study, Digital Nomad & D7 Guide 2026', excerpt:'D3 highly qualified, D7 passive income, digital nomad visa. What AIMA Portugal requires.' },
{ file:'qatar-visa-from-nigeria-2026-work-permit-kafala-re.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Qatar Ministry of Labour',
  title:'Qatar Visa from Nigeria 2026: Work Permit, Kafala Reform & What Actually Changed', excerpt:'Kafala reform reality check. What changed legally, what has not, and what workers must verify.' },
{ file:'romania-visa-from-nigeria-2026--study-work-and-the.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Romanian MFA / ANC',
  title:'Romania 2026 — EU Study, Work & the Citizenship Repatriation Program', excerpt:'Schengen since Jan 2025. Tuition from EUR 2,000/year. Citizenship repatriation via Law 21/1991.' },
{ file:'rwanda-visa-from-nigeria-2026-investor-permit-skil.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Rwanda DGI',
  title:'Rwanda Visa from Nigeria 2026: Investor Permit, Skilled Worker & Business Registration', excerpt:'Africa\'s fastest business registration. Investor permit and skilled worker permit requirements.' },
{ file:'saudi-arabia-visa-from-nigeria-2026-work-visa-prem.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'MHRSD Saudi Arabia',
  title:'Saudi Arabia Visa from Nigeria 2026: Work Visa, Premium Residency & Vision 2030', excerpt:'Kafala system, Nitaqat compliance, Premium Residency. What Vision 2030 routes actually require.' },
{ file:'serbia-visa-from-nigeria-2026--work-permit-eu-cand.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Serbian MUP',
  title:'Serbia Visa from Nigeria 2026 — Work Permit, EU Candidate Status & TikTok Ads Reality', excerpt:'EU candidate country. Work permit requirements and what the TikTok ads leave out.' },
{ file:'singapore-visa-from-nigeria-2026.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'MOM Singapore',
  title:'Singapore Visa from Nigeria 2026: Employment Pass, S Pass & Work Routes', excerpt:'EP SGD 5,000/month, S Pass SGD 3,150/month. COMPASS framework explained for African applicants.' },
{ file:'slovakia-eu-citizenship-2026--ancestry-dual-passpo.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Slovak Ministry of Interior',
  title:'Slovakia EU Citizenship 2026 — Ancestry, Dual Passport Rules & Free Eligibility Assessment', excerpt:'EU citizenship via Slovak ancestry. Dual passport rules and what the eligibility assessment involves.' },
{ file:'slovenia-eu-citizenship-2026--naturalisation-ances.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Slovenian Ministry of Interior',
  title:'Slovenia EU Citizenship 2026 — Naturalisation, Ancestry & Passport Benefits', excerpt:'EU citizenship via naturalisation or ancestry. What Slovenia requires and the passport benefits.' },
{ file:'south-africa-visa-from-nigeria-2026-critical-skill.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'DHA South Africa',
  title:'South Africa Visa from Nigeria 2026: Critical Skills Visa & Work Permit', excerpt:'Critical Skills Visa, work permit and what the DHA process actually involves for Nigerian applicants.' },
{ file:'south-korea-visa-from-nigeria-2026-student-visa-kg.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Korean Ministry of Justice',
  title:'South Korea Visa from Nigeria 2026: Student Visa, KGSP Scholarship & Work Visa', excerpt:'KGSP KRW 900,000/month, USD 9,000 student funds, E-7 work visa. What Korea requires.' },
{ file:'spain-visa-from-nigeria-the-2026-reality-check.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Spanish Ministry of Interior',
  title:'Spain Visa from Nigeria: The 2026 Reality Check', excerpt:'Digital nomad EUR 2,646/month, Beckham Law tax regime. What Spain\'s immigration system requires.' },
{ file:'sweden-visa-from-nigeria-2026-study-permit-and-wor.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Migrationsverket Sweden',
  title:'Sweden Visa from Nigeria 2026: Study Permit & Work Permit Guide', excerpt:'Work permit and study permit. What Migrationsverket requires from Nigerian applicants.' },
{ file:'switzerland-visa-from-nigeria-2026-study-permit-an.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'SEM Switzerland',
  title:'Switzerland Visa from Nigeria 2026: Study Permit & Work Permit Guide', excerpt:'Permit B, EU Blue Card and study permit. What SEM Switzerland requires.' },
{ file:'uae-visa-from-nigeria-2026-employment-visa-freelan.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'MOHRE UAE',
  title:'UAE Visa from Nigeria 2026: Employment Visa, Freelance Permit & Golden Visa', excerpt:'Employment visa, freelance permit, Golden Visa and Green Visa. What MOHRE requires.' },
{ file:'uk-visa-from-nigeria-skilled-worker-and-student-vi.jpg', category:'Country Audits', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'UKVI gov.uk',
  title:'UK Visa from Nigeria: Skilled Worker & Student Visa Guide 2026', excerpt:'GBP 38,700 salary threshold, student CAS, Graduate visa. What UKVI actually requires.' },
{ file:'usa-visa-from-nigeria-f-1-student-and-work-visa-gu.jpg', category:'Country Audits', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'USCIS / US State Dept',
  title:'USA Visa from Nigeria: F-1 Student & Work Visa Guide 2026', excerpt:'F-1 student visa, H-1B lottery, O-1 extraordinary ability. What the US system actually requires.' },
{ file:'lithuania-visa-from-nigeria-2026-study-work-and-th.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Lithuanian Migration Dept',
  title:'Lithuania Visa from Nigeria 2026: Study, Work & EU Blue Card Route', excerpt:'EU Blue Card EUR 19,572 threshold, study permit and work permit. What Lithuania requires.' },
{ file:'luxembourg-visa-from-nigeria-2026-study-and-work-a.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Guichet.lu Luxembourg',
  title:'Luxembourg Visa from Nigeria 2026: Study & Work Authorisation Guide', excerpt:'Work authorisation and study permit. What Luxembourg requires from Nigerian applicants.' },
{ file:'malta-visa-from-nigeria-2026-study-and-single-perm.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Identita Malta',
  title:'Malta Visa from Nigeria 2026: Study & Single Permit Work Guide', excerpt:'Single Permit for work and study permit. What Malta\'s Identita agency requires.' },
{ file:'mauritius-visa-from-nigeria-2026-premium-visa-occu.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'EDB Mauritius',
  title:'Mauritius Visa from Nigeria 2026: Premium Visa, Occupation Permit & GBL', excerpt:'Six distinct routes. Premium Visa for remote workers, Occupation Permit, Global Business Licence.' },
{ file:'namibia-visa-from-nigeria-2026-digital-nomad-visa-.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Namibia Ministry of Home Affairs',
  title:'Namibia Visa from Nigeria 2026: Digital Nomad Visa & Work Permit', excerpt:'Digital Nomad Visa and work permit. USD 2,000/month income threshold.' },
{ file:'netherlands-visa-from-nigeria-the-2026-reality-che.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'IND Netherlands',
  title:'Netherlands Visa from Nigeria: The 2026 Reality Check', excerpt:'Highly Skilled Migrant, Orientation Year and startup visa. What the IND actually requires.' },
{ file:'new-zealand-visa-from-nigeria-2026-student-visa-ae.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Immigration New Zealand',
  title:'New Zealand Visa from Nigeria 2026: Student Visa, AEWV & Skilled Migrant', excerpt:'SMC direct residence, NZD 20,000 student funds, AEWV work visa. What INZ requires.' },
{ file:'norway-visa-from-nigeria-2026-study-permit-and-ski.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'UDI Norway',
  title:'Norway Visa from Nigeria 2026: Study Permit & Skilled Worker Permit', excerpt:'Free university tuition, skilled worker permit. What UDI Norway requires.' },
{ file:'oman-visa-from-nigeria-2026-work-visa-freelance-pe.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'mol.gov.om Oman',
  title:'Oman Visa from Nigeria 2026: Work Visa, Freelance Permit & What Agents Get Wrong', excerpt:'OMR 150-350/month salary range, freelance permit. What agents misrepresent about Oman.' },
{ file:'paraguay-visa-from-nigeria-2026--residency-tax-and.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'SUACE Paraguay',
  title:'Paraguay Visa from Nigeria 2026 — Residency, Tax & Business Routes', excerpt:'Territorial tax system, SUACE investor pass and residency. What Paraguay actually requires.' },
{ file:'poland-visa-from-nigeria-2026-study-work-and-the-e.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'UDSC Poland',
  title:'Poland Visa from Nigeria 2026: Study, Work & the Employee Card Explained', excerpt:'EUR 1,000/year tuition, Employee Card work permit. What Poland requires.' },
{ file:'portugal-visa-from-nigeria-study-digital-nomad-and.jpg', category:'Country Audits', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'AIMA Portugal',
  title:'Portugal Visa from Nigeria: Study, Digital Nomad & D7 Guide 2026', excerpt:'D3 highly qualified, D7 passive income, digital nomad visa. What AIMA Portugal requires.' },
{ file:'qatar-visa-from-nigeria-2026-work-permit-kafala-re.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Qatar Ministry of Labour',
  title:'Qatar Visa from Nigeria 2026: Work Permit, Kafala Reform & What Actually Changed', excerpt:'Kafala reform reality check. What changed legally, what has not, and what workers must verify.' },
{ file:'romania-visa-from-nigeria-2026--study-work-and-the.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Romanian MFA / ANC',
  title:'Romania 2026 — EU Study, Work & the Citizenship Repatriation Program', excerpt:'Schengen since Jan 2025. Tuition from EUR 2,000/year. Citizenship repatriation via Law 21/1991.' },
{ file:'rwanda-visa-from-nigeria-2026-investor-permit-skil.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Rwanda DGI',
  title:'Rwanda Visa from Nigeria 2026: Investor Permit, Skilled Worker & Business Registration', excerpt:'Africa fastest business registration. Investor permit and skilled worker permit requirements.' },
{ file:'saudi-arabia-visa-from-nigeria-2026-work-visa-prem.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'MHRSD Saudi Arabia',
  title:'Saudi Arabia Visa from Nigeria 2026: Work Visa, Premium Residency & Vision 2030', excerpt:'Kafala system, Nitaqat compliance, Premium Residency. What Vision 2030 routes actually require.' },
{ file:'serbia-visa-from-nigeria-2026--work-permit-eu-cand.jpg', category:'Country Audits', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Serbian MUP',
  title:'Serbia Visa from Nigeria 2026 — Work Permit, EU Candidate Status', excerpt:'EU candidate country. Work permit requirements and what the TikTok ads leave out.' },
{ file:'singapore-visa-from-nigeria-2026.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'MOM Singapore',
  title:'Singapore Visa from Nigeria 2026: Employment Pass, S Pass & Work Routes', excerpt:'EP SGD 5,000/month, S Pass SGD 3,150/month. COMPASS framework for African applicants.' },
{ file:'slovakia-eu-citizenship-2026--ancestry-dual-passpo.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Slovak Ministry of Interior',
  title:'Slovakia EU Citizenship 2026 — Ancestry, Dual Passport Rules', excerpt:'EU citizenship via Slovak ancestry. Dual passport rules and free eligibility assessment.' },
{ file:'slovenia-eu-citizenship-2026--naturalisation-ances.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Slovenian Ministry of Interior',
  title:'Slovenia EU Citizenship 2026 — Naturalisation, Ancestry & Passport Benefits', excerpt:'EU citizenship via naturalisation or ancestry. What Slovenia requires and the passport benefits.' },
{ file:'south-africa-visa-from-nigeria-2026-critical-skill.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'DHA South Africa',
  title:'South Africa Visa from Nigeria 2026: Critical Skills Visa & Work Permit', excerpt:'Critical Skills Visa, work permit and what the DHA process actually involves.' },
{ file:'south-korea-visa-from-nigeria-2026-student-visa-kg.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Korean Ministry of Justice',
  title:'South Korea Visa from Nigeria 2026: Student Visa, KGSP Scholarship & Work Visa', excerpt:'KGSP KRW 900,000/month, USD 9,000 student funds, E-7 work visa. What Korea requires.' },
{ file:'spain-visa-from-nigeria-the-2026-reality-check.jpg', category:'Country Audits', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Spanish Ministry of Interior',
  title:'Spain Visa from Nigeria: The 2026 Reality Check', excerpt:'Digital nomad EUR 2,646/month, Beckham Law tax regime. What Spain requires.' },
{ file:'sweden-visa-from-nigeria-2026-study-permit-and-wor.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Migrationsverket Sweden',
  title:'Sweden Visa from Nigeria 2026: Study Permit & Work Permit Guide', excerpt:'Work permit and study permit. What Migrationsverket requires from Nigerian applicants.' },
{ file:'switzerland-visa-from-nigeria-2026-study-permit-an.jpg', category:'Country Audits', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'SEM Switzerland',
  title:'Switzerland Visa from Nigeria 2026: Study Permit & Work Permit Guide', excerpt:'Permit B, EU Blue Card and study permit. What SEM Switzerland requires.' },
{ file:'uae-visa-from-nigeria-2026-employment-visa-freelan.jpg', category:'Country Audits', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'MOHRE UAE',
  title:'UAE Visa from Nigeria 2026: Employment Visa, Freelance Permit & Golden Visa', excerpt:'Employment visa, freelance permit, Golden Visa and Green Visa. What MOHRE requires.' },
{ file:'uk-visa-from-nigeria-skilled-worker-and-student-vi.jpg', category:'Country Audits', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'UKVI gov.uk',
  title:'UK Visa from Nigeria: Skilled Worker & Student Visa Guide 2026', excerpt:'GBP 38,700 salary threshold, student CAS, Graduate visa. What UKVI actually requires.' },
{ file:'usa-visa-from-nigeria-f-1-student-and-work-visa-gu.jpg', category:'Country Audits', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'USCIS / US State Dept',
  title:'USA Visa from Nigeria: F-1 Student & Work Visa Guide 2026', excerpt:'F-1 student visa, H-1B lottery, O-1 extraordinary ability. What the US system requires.' },
// ── Guides ────────────────────────────────────────────────────────────────────
{ file:'how-to-write-a-visa-motivation-letter-that-works.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Official consulate guidance',
  title:'How to Write a Visa Motivation Letter That Works', excerpt:'Structure, tone and what consulates actually look for. Template and common mistakes to avoid.' },
{ file:'romania-eu-citizenship-repatriation-2026--complete.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Romanian ANC',
  title:'Romania EU Citizenship Repatriation 2026 — Complete Document Checklist', excerpt:'Full ANC submission checklist. What documents are required and what agents misrepresent.' },
{ file:'afcfta-business-corridors-2026-rwanda-mauritius-gh.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'AfCFTA Secretariat',
  title:'AfCFTA Business Corridors 2026: Rwanda, Mauritius, Ghana & Kenya as HQ Hubs', excerpt:'How to use AfCFTA corridors to structure an African business hub. What each country offers.' },
{ file:'african-diaspora-repatriation-guide-2026-turning-a.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'African Diaspora Repatriation Guide 2026: Turning a Visit Home into a Business Base', excerpt:'How diaspora returnees can structure residency, tax and business registration across Africa.' },
{ file:'how-to-open-a-bank-account-in-rwanda-as-a-foreigne.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Rwanda Development Board',
  title:'How to Open a Bank Account in Rwanda as a Foreigner 2026', excerpt:'Practical guide for African professionals. Documents required, banks available, timeline.' },
{ file:'kenya-special-pass--east-africa-business-hub-strat.jpg', category:'Guides — Business', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Kenya DHS',
  title:'Kenya Special Pass & East Africa Business Hub Strategy 2026', excerpt:'Special Pass for business visitors, work permit and GIPC investor routes for East Africa.' },
{ file:'paraguay-as-a-nomad-and-business-base-2026-territo.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'SUACE Paraguay',
  title:'Paraguay as a Nomad & Business Base 2026: Territorial Tax, SUACE & Residency', excerpt:'Territorial tax system, SUACE investor pass and what Paraguay offers digital nomads.' },
{ file:'paraguay-suace-investor-pass-2026-fast-track-perma.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'SUACE Paraguay',
  title:'Paraguay SUACE Investor Pass 2026: Fast-Track Permanent Residency', excerpt:'What is confirmed and what awaits verification. SUACE requirements and timeline.' },
{ file:'document-authentication-for-nigerian-visa-applican.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Nigerian Ministry of Foreign Affairs',
  title:'Document Authentication for Nigerian Visa Applicants: Apostille, Sworn Translation & APS', excerpt:'Apostille, sworn translation and APS authentication. What each destination requires.' },
{ file:'how-to-fund-a-german-blocked-account-from-nigeria-.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Federal Foreign Office Germany',
  title:'How to Fund a German Blocked Account from Nigeria: The Complete 2026 Guide', excerpt:'EUR 11,208 blocked account. Which banks accept Nigerian transfers and what the process involves.' },
{ file:'african-digital-nomad-hubs-2026-mauritius-cape-ver.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'African Digital Nomad Hubs 2026: Mauritius, Cape Verde & Namibia', excerpt:'Three verified remote work visa routes on the African continent. Real costs and requirements.' },
{ file:'best-countries-for-african-digital-nomads-2026-ver.jpg', category:'Guides', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Best Countries for African Digital Nomads 2026: Verified Routes, Real Costs', excerpt:'Honest comparison of digital nomad visa routes available to African passport holders.' },
{ file:'croatia-eu-citizenship-by-ancestry--naturalisation.jpg', category:'Guides — Mobility', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Croatian Ministry of Interior',
  title:'Croatia EU Citizenship by Ancestry & Naturalisation 2026 — No Language Exam Routes', excerpt:'EU citizenship via Croatian ancestry. Routes that do not require a language exam.' },
{ file:'eu-passport-without-relocation-2026--croatia-slova.jpg', category:'Guides — Mobility', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Official ministry sources',
  title:'EU Passport Without Relocation 2026 — Croatia, Slovakia & Slovenia Compared', excerpt:'Three EU citizenship routes that do not require you to live in Europe. What each requires.' },
{ file:'ghana-right-of-abode-2026--who-qualifies-and-how-t.jpg', category:'Guides — Mobility', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Ghana Immigration Service',
  title:'Ghana Right of Abode 2026 — Who Qualifies and How to Apply', excerpt:'Right of Abode for diaspora Africans. Who qualifies, what documents are required, timeline.' },
{ file:'how-to-prove-remote-income-for-a-visa-application-.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Official consulate guidance',
  title:'How to Prove Remote Income for a Visa Application 2026', excerpt:'The documents that actually work. Bank statements, contracts, invoices — what consulates accept.' },
{ file:'ireland-stamp-4-to-irish-citizenship--the-complete.jpg', category:'Guides — Mobility', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Irish Immigration Service',
  title:'Ireland Stamp 4 to Irish Citizenship — The Complete 5-Year Path 2026', excerpt:'From Stamp 4 to naturalisation. What the 5-year residency requirement actually involves.' },
{ file:'passport-tiers-explained-what-your-travel-document.jpg', category:'Guides', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'Henley Passport Index',
  title:'Passport Tiers Explained: What Your Travel Document Actually Unlocks', excerpt:'Nigerian passport: 46 destinations, Tier 4. Mauritius: 156. What separates Tier 1 from Tier 4.' },
{ file:'tax-residency-for-african-remote-workers-2026-what.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Tax Residency for African Remote Workers 2026: What You Need to Know Before Relocating', excerpt:'How tax residency works, what triggers it, and what to do before you leave Nigeria.' },
{ file:'asian-and-nordic-tech-accelerators-for-african-fou.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Asian & Nordic Tech Accelerators for African Founders 2026: Zero-Equity Programs', excerpt:'Zero-equity accelerator programs in Asia and Nordic countries with visa pathways attached.' },
{ file:'european-study-destinations-for-nigerian-students-.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'European Study Destinations for Nigerian Students 2027 — Lithuania, Slovakia, Latvia, Norway', excerpt:'Four low-cost EU study destinations compared. Tuition, living costs and visa requirements.' },
{ file:'france-campus-france-application-process-2026--the.jpg', category:'Guides — Study', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Campus France',
  title:'France Campus France Application Process 2026 — Complete Guide for African Students', excerpt:'Step-by-step Campus France application. What the process requires and common mistakes.' },
{ file:'tuition-free-and-low-cost-study-in-northern-europe.jpg', category:'Guides', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Tuition-Free & Low-Cost Study in Northern Europe & Asia for African Applicants 2026', excerpt:'Germany, Norway, Finland, Japan and South Korea. What zero-tuition actually means in practice.' },
{ file:'how-to-formally-cease-nigerian-tax-residency-with-.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'FIRS Nigeria',
  title:'How to Formally Cease Nigerian Tax Residency with FIRS 2026', excerpt:'The practical steps to formally exit Nigerian tax residency. What FIRS requires.' },
{ file:'crs-explained-for-african-professionals-2026-how-y.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'OECD / FIRS Nigeria',
  title:'CRS Explained for African Professionals 2026: How Your Foreign Bank Account Gets Reported', excerpt:'How Common Reporting Standard works and what gets reported to Nigeria automatically.' },
{ file:'fatca-for-nigerians-with-us-bank-accounts-2026-wha.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'IRS / US Treasury',
  title:'FATCA for Nigerians with US Bank Accounts 2026: What Gets Reported and to Whom', excerpt:'FATCA reporting obligations for Nigerians with US accounts. What the IRS shares with FIRS.' },
{ file:'mauritius-gbl-and-crs-2026-how-the-holding-company.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'FSC Mauritius',
  title:'Mauritius GBL and CRS 2026: How the Holding Company Structure Interacts with Reporting', excerpt:'How the Global Business Licence structure interacts with CRS automatic reporting.' },
{ file:'split-residency-structuring-2026-how-to-legally-ma.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Split Residency Structuring 2026: How to Legally Manage Tax Residency Across Countries', excerpt:'How to legally structure tax residency across multiple countries. What triggers residency.' },
{ file:'uae-second-residency-and-crs-2026-how-dubai-reside.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'UAE Federal Tax Authority',
  title:'UAE Second Residency and CRS 2026: How Dubai Residency Affects Reporting to Nigeria', excerpt:'How UAE residency interacts with CRS and what gets reported to Nigerian authorities.' },
{ file:'schengen-visa-financial-proof-2026-exactly-what-ba.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Official Schengen consulate guidance',
  title:'Schengen Visa Financial Proof 2026: Exactly What Banks & Consulates Want to See', excerpt:'Bank statement format, minimum balance, cover letter. What Schengen consulates actually accept.' },
{ file:'schengen-visa-rejection-recovery-2026-what-to-do-a.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Official Schengen guidance',
  title:'Schengen Visa Rejection Recovery 2026: What to Do After a Refusal', excerpt:'How to reapply after a Schengen refusal. What to change and what the refusal code means.' },
{ file:'asia-pacific-work-visas-for-africans-2026-australi.jpg', category:'Guides', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Asia-Pacific Work Visas for Africans 2026: Australia, New Zealand, Japan & South Korea', excerpt:'Four verified work visa routes in Asia-Pacific. What each country requires from African applicants.' },
{ file:'australia-dama-shortage-occupations-2026-trades-an.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'DHA Australia',
  title:'Australia DAMA Shortage Occupations 2026: Trades & Regional Work Routes', excerpt:'Which trades qualify under DAMA agreements. Regional employer sponsorship requirements.' },
{ file:'australia-working-holiday-visa-2026-subclass-417-a.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'DHA Australia',
  title:'Australia Working Holiday Visa 2026: Subclass 417 & 462 — Eligibility Correction Notice', excerpt:'Nigerian nationals are not eligible for subclass 417 or 462. What the eligibility actually requires.' },
{ file:'canada-warehouse-and-logistics-work-permit-2026--h.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Canada Warehouse & Logistics Work Permit 2026 — How LMIA Sponsorship Works', excerpt:'LMIA-backed work permit for warehouse and logistics roles. What the sponsorship process requires.' },
{ file:'domestic-worker-rights-in-qatar-uae-and-saudi-arab.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'ILO / Ministry of Labour per country',
  title:'Domestic Worker Rights in Qatar, UAE & Saudi Arabia 2026: What the Law Says', excerpt:'Legal protections for domestic workers in the Gulf. What the law says vs what agents claim.' },
{ file:'europe-work-visas-for-africans-2026-germany-uk-por.jpg', category:'Guides', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Europe Work Visas for Africans 2026: Germany, UK, Portugal, Spain & Ireland', excerpt:'Five verified European work visa routes compared. Requirements, costs and timelines.' },
{ file:'finland-work-permit-for-african-software-developer.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Finnish Immigration Service',
  title:'Finland Work Permit for African Software Developers 2026 — Salary Threshold & Process', excerpt:'Salary threshold, process and timeline for Finnish work permit for tech professionals.' },
{ file:'germany-au-pair-visa-2026-age-18-26-eur-260month-p.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Federal Foreign Office Germany',
  title:'Germany Au Pair Visa 2026: Age 18-26, EUR 260/Month Pocket Money', excerpt:'Au pair visa requirements. Age 18-26, EUR 260/month pocket money, cultural exchange conditions.' },
{ file:'germany-ausbildung-for-nigerians-2026--why-most-pe.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Federal Foreign Office Germany',
  title:'Germany Ausbildung for Nigerians 2026 — Why Most People Fail & What Actually Works', excerpt:'Vocational training visa reality. Why most applications fail and what the process actually requires.' },
{ file:'germany-care-work--how-to-find-a-pflegeheim-employ.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Federal Employment Agency Germany',
  title:'Germany Care Work — How to Find a Pflegeheim Employer from Nigeria 2026', excerpt:'How to find a verified care home employer in Germany. What the recognition process requires.' },
{ file:'germany-care-work-visa-2026--the-pflegekräfte-rout.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Federal Foreign Office Germany',
  title:'Germany Care Work Visa 2026 — The Pflegekrafte Route with a Lower Bar Than Nursing', excerpt:'Care work visa for non-nurses. Lower qualification bar than nursing, what the route requires.' },
{ file:'germany-job-seeker-visa-vs-chancenkarte-2026--whic.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Federal Foreign Office Germany',
  title:'Germany Job Seeker Visa vs Chancenkarte 2026 — Which Route Is Right for You?', excerpt:'Side-by-side comparison. Which route fits your qualifications and what each requires.' },
{ file:'germany-shortage-occupation-list-2026-which-jobs-a.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Federal Employment Agency Germany',
  title:'Germany Shortage Occupation List 2026: Which Jobs Are in Demand', excerpt:'Which occupations are on the shortage list and what that means for your visa application.' },
{ file:'how-to-read-a-gulf-employment-contract--what-to-ch.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'ILO / Ministry of Labour per country',
  title:'How to Read a Gulf Employment Contract — What to Check Before You Sign', excerpt:'Key clauses to verify before signing a Gulf contract. What agents do not tell you.' },
{ file:'how-to-spot-a-fake-travel-agent-in-nigeria--the-10.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Federal Ministry of Labour Nigeria',
  title:'How to Spot a Fake Travel Agent in Nigeria — The 10-Point Checklist', excerpt:'Verify Ministry of Labour licence, CAC registration, employer name. 10 checks before paying.' },
{ file:'how-to-verify-a-recruitment-agent-is-legitimate-20.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Federal Ministry of Labour Nigeria',
  title:'How to Verify a Recruitment Agent is Legitimate 2026: Red Flags & Checks', excerpt:'Red flags and verification steps. What a legitimate agent must be able to show you.' },
{ file:'intra-africa-work-opportunities-2026-south-africa-.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Intra-Africa Work Opportunities 2026: South Africa, Rwanda, Kenya, Ghana & Mauritius', excerpt:'Five intra-Africa work routes with verified permit requirements and salary benchmarks.' },
{ file:'ireland-critical-skills-2026.jpg', category:'Guides — Work', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Irish Immigration Service',
  title:'Ireland Critical Skills Work Permit for African Software Engineers 2026', excerpt:'EUR 38,000 minimum salary, no labour market test, Stamp 4 after 2 years. What it actually means.' },
{ file:'ireland-healthcare-work-permit-for-african-allied-.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Irish Immigration Service',
  title:'Ireland Healthcare Work Permit for African Allied Health Professionals 2026', excerpt:'Work permit routes for allied health professionals beyond nursing. What Ireland requires.' },
{ file:'ireland-nursing-visa-2026--nmbi-registration-step-.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'NMBI Ireland',
  title:'Ireland Nursing Visa 2026 — NMBI Registration Step by Step', excerpt:'NMBI registration process for Nigerian nurses. Step-by-step from application to work permit.' },
{ file:'ireland-working-holiday-authorisation-2026--eligib.jpg', category:'Guides', readTime:'7 min', evidenceStatus:'verified', sourceAuthority:'Irish Immigration Service',
  title:'Ireland Working Holiday Authorisation 2026 — Eligibility Correction Notice', excerpt:'Who is actually eligible for the Irish Working Holiday Authorisation. What agents get wrong.' },
{ file:'italy-decreto-flussi-work-quota-2026--how-to-apply.jpg', category:'Guides — Work', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Italian Ministry of Interior',
  title:'Italy Decreto Flussi Work Quota 2026 — How to Apply & What You Need to Know', excerpt:'Annual work quota system. How to apply, what the click-day process involves, what to prepare.' },
{ file:'job-assistance-when-you-get-there--why-this-phrase.jpg', category:'Guides', readTime:'7 min', evidenceStatus:'verified', sourceAuthority:'Federal Ministry of Labour Nigeria',
  title:'Job Assistance When You Get There — Why This Phrase Should Stop You', excerpt:'Why "job assistance on arrival" is a red flag. What legitimate work visa routes actually look like.' },
{ file:'kafala-reform-tracker-2026.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'ILO / Ministry of Labour per country',
  title:'Kafala Reform Tracker 2026 — Qatar, UAE, Saudi Arabia, Kuwait, Oman, Bahrain', excerpt:'Country-by-country breakdown of Kafala reforms. What changed legally and what has not.' },
{ file:'middle-east-work-visas-for-africans-2026-uae-qatar.jpg', category:'Guides', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Middle East Work Visas for Africans 2026: UAE, Qatar, Oman & Saudi Arabia', excerpt:'Four Gulf work visa routes compared. What is actually required vs what agents claim.' },
{ file:'is-mongolia-a-real-work-destination-for-nigerians-.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'Is Mongolia a Real Work Destination for Nigerians? The NGN 8 Million Question', excerpt:'Reality check on Mongolia work visa offers. What the NGN 8 million promise actually means.' },
{ file:'netherlands-highly-skilled-migrant-visa-for-africa.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'IND Netherlands',
  title:'Netherlands Highly Skilled Migrant Visa for African Tech Workers 2026', excerpt:'Salary threshold, IND process and what the Highly Skilled Migrant route requires.' },
{ file:'netherlands-orientation-year-visa--startup-visa-20.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'IND Netherlands',
  title:'Netherlands Orientation Year Visa & Startup Visa 2026 — Two Routes Not in the HSM Guide', excerpt:'Orientation Year for graduates and Startup Visa for founders. What each route requires.' },
{ file:'new-zealand-working-holiday-visa-2026--nigerian-na.jpg', category:'Guides', readTime:'7 min', evidenceStatus:'verified', sourceAuthority:'Immigration New Zealand',
  title:'New Zealand Working Holiday Visa 2026 — Nigerian Nationals Not Eligible', excerpt:'Nigerian nationals are not eligible for the NZ Working Holiday Visa. What the eligibility requires.' },
{ file:'north-america-work-visas-for-africans-2026-canada-.jpg', category:'Guides', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'IRCC / USCIS',
  title:'North America Work Visas for Africans 2026: Canada & USA — Official Requirements', excerpt:'Canada Express Entry and US H-1B compared. What the official requirements actually say.' },
{ file:'oman-freelance-visa-vs-employment-visa--what-is-th.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'mol.gov.om Oman',
  title:'Oman Freelance Visa vs Employment Visa — What Is the Difference', excerpt:'Side-by-side comparison of Oman freelance and employment visa. What each route requires.' },
{ file:'oman-work-visa-for-mechanics-and-electricians-2026.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'mol.gov.om Oman',
  title:'Oman Work Visa for Mechanics & Electricians 2026 — What the Job Actually Pays', excerpt:'Trades work visa for mechanics and electricians. Salary reality and what the process requires.' },
{ file:'what-to-do-if-your-employer-confiscates-your-passp.jpg', category:'Guides', readTime:'7 min', evidenceStatus:'verified', sourceAuthority:'ILO / Embassy guidance',
  title:'What to Do If Your Employer Confiscates Your Passport Abroad', excerpt:'Your legal rights, who to contact and the steps to take if your passport is confiscated.' },
{ file:'poland-construction-and-manufacturing-work-permit-.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'UDSC Poland',
  title:'Poland Construction & Manufacturing Work Permit 2026 — The EU Entry Route', excerpt:'Work permit for construction and manufacturing. What Poland requires and the EU entry benefit.' },
{ file:'qatar-work-visa-2026--what-the-ngn-32-million-offe.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Qatar Ministry of Labour',
  title:'Qatar Work Visa 2026 — What the NGN 3.2 Million Offer Actually Means', excerpt:'Reality check on Qatar work visa offers. What the salary figures mean after deductions.' },
{ file:'saudi-arabia-work-visa-2026--honest-guide-to-abshe.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'MHRSD Saudi Arabia',
  title:'Saudi Arabia Work Visa 2026 — Honest Guide to Absher, Qiwa, Kafala', excerpt:'Absher, Qiwa and Kafala explained. What agents get wrong about Saudi work visas.' },
{ file:'serbia-work-visa-2026--what-the-tiktok-ads-are-not.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Serbian MUP',
  title:'Serbia Work Visa 2026 — What the TikTok Ads Are Not Telling You', excerpt:'Reality check on Serbia work visa TikTok promotions. What the permit actually requires.' },
{ file:'singapore-employment-pass-for-african-tech-workers.jpg', category:'Guides', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'MOM Singapore',
  title:'Singapore Employment Pass for African Tech Workers 2026 — COMPASS Explained', excerpt:'COMPASS scoring system for EP applications. What African tech workers need to score.' },
{ file:'singapore-s-pass-for-african-mid-skilled-workers-2.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'MOM Singapore',
  title:'Singapore S Pass for African Mid-Skilled Workers 2026 — What COMPASS Means for You', excerpt:'S Pass COMPASS requirements for mid-skilled workers. SGD 3,150/month minimum salary.' },
{ file:'south-africa-critical-skills-visa--occupation-list.jpg', category:'Guides — Work', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'DHA South Africa',
  title:'South Africa Critical Skills Visa — Occupation List Deep Dive 2026', excerpt:'Which occupations qualify for the Critical Skills Visa. What the DHA occupation list requires.' },
{ file:'switzerland-work-permit-2026--permit-b-priority-ch.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'SEM Switzerland',
  title:'Switzerland Work Permit 2026 — Permit B, Priority Check & EU Blue Card', excerpt:'Permit B, priority check and EU Blue Card for African professionals. What SEM requires.' },
{ file:'uae-work-visa-for-electricians-and-plumbers-from-n.jpg', category:'Guides', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'MOHRE UAE',
  title:'UAE Work Visa for Electricians & Plumbers from Nigeria 2026 — Trades Route Explained', excerpt:'Trades work visa for electricians and plumbers. What MOHRE requires and salary benchmarks.' },
{ file:'uk-global-talent-visa-2026--the-endorsement-based-.jpg', category:'Guides — Work', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'UKVI gov.uk',
  title:'UK Global Talent Visa 2026 — No Salary Threshold, No Job Offer, Endorsement-Gated', excerpt:'The only UK route with no employer requirement. Endorsed by UKRI, Arts Council, BFI or RIBA.' },
{ file:'uk-shortage-occupation-list-2026-immigration-salar.jpg', category:'Guides', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'UKVI gov.uk',
  title:'UK Shortage Occupation List 2026: Immigration Salary List & What Changed', excerpt:'What changed when the shortage occupation list became the Immigration Salary List.' },
{ file:'what-zero-deposit-visa-offers-actually-mean.jpg', category:'Guides', readTime:'7 min', evidenceStatus:'verified', sourceAuthority:'Primary-source verified',
  title:'What Zero Deposit Visa Offers Actually Mean', excerpt:'What "zero deposit" visa offers actually mean. The hidden costs and what to verify.' },
// ── Business Playbooks ────────────────────────────────────────────────────────
{ file:'antigua-and-barbuda-citizenship-by-investment-2026.jpg', category:'Business Playbooks', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Antigua CIP Unit',
  title:'Antigua & Barbuda Citizenship by Investment 2026 — What USD 230,000 Actually Buys', excerpt:'USD 230,000 minimum, 156 countries visa-free. What the CIP unit actually requires.' },
{ file:'mauritius-global-business-licence-2026-the-holding.jpg', category:'Business Playbooks', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'FSC Mauritius',
  title:'Mauritius Global Business Licence 2026: The Holding Company Structure for African Investors', excerpt:'GBL holding company structure, CRS interaction and what FSC Mauritius requires.' },
{ file:'rak-free-zone-company-formation-for-african-entrep.jpg', category:'Business Playbooks', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'RAKEZ UAE',
  title:'RAK Free Zone Company Formation for African Entrepreneurs 2026', excerpt:'~USD 900 setup cost, privacy benefits, CRS interaction. What RAKEZ actually requires.' },
{ file:'uk-company-setup-from-africa-2026-uk-ltd-bank-acco.jpg', category:'Business Playbooks', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Companies House UK',
  title:'UK Company Setup from Africa 2026: UK Ltd, Bank Account & Tax Obligations', excerpt:'GBP 12 Companies House registration. Bank account options and tax obligations for non-residents.' },
{ file:'us-llc-setup.jpg', category:'Business Playbooks', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'US State filing authorities',
  title:'How to Form a US LLC from Nigeria in 5 Minutes (2026 Guide)', excerpt:'Wyoming or Delaware LLC from Nigeria. What the filing requires and what it does not give you.' },

// ── Professional Playbooks ────────────────────────────────────────────────────
{ file:'australia-dama-regional-stream-2026-the-employer-s.jpg', category:'Professional Playbooks', readTime:'13 min', evidenceStatus:'verified', sourceAuthority:'DHA Australia',
  title:'Australia DAMA Regional Stream 2026: Age Cap Extended to 55, PR After 3 Years', excerpt:'Age cap raised to 55, English floor reduced, salary concessions up to 10%. PR via subclass 191.' },
{ file:'australia-skilled-independent-visa-189--state-nomi.jpg', category:'Professional Playbooks', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'DHA Australia',
  title:'Australia Skilled Independent Visa 189 & State Nominated 190 — 2026 Playbook', excerpt:'Points-tested permanent residence. What the skills assessment and points test actually require.' },
{ file:'canada-express-entry-2026.jpg', category:'Professional Playbooks', readTime:'16 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Canada Express Entry: The Complete 2026 Guide for Nigerians', excerpt:'CRS cut-offs 470-550+, category-based draws for STEM and healthcare. How to maximise your ITA.' },
{ file:'canada-francophone-immigration-for-caregivers-and-.jpg', category:'Professional Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Canada Francophone Immigration for Caregivers & PSWs 2026', excerpt:'CLB 5 French, FCIP pathway and caregiver streams. What IRCC requires for francophone applicants.' },
{ file:'french-language-as-a-canada-pr-strategy-2026--how-.jpg', category:'Professional Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'French Language as a Canada PR Strategy 2026 — How CRS 407 Changes Everything', excerpt:'Category-based draws for French speakers. CRS 407 vs 490+ in general draws. What it requires.' },
{ file:'canada-healthcare-immigration-for-nigerian-nurses-.jpg', category:'Professional Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Canada Healthcare Immigration for Nigerian Nurses 2026 — Provincial Nominee Programs', excerpt:'PNP +600 CRS points, NCLEX requirement and provincial healthcare streams for Nigerian nurses.' },
{ file:'canada-pnp-tech-streams-for-african-professionals-.jpg', category:'Professional Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Canada PNP Tech Streams for African Professionals 2026 — Ontario, BC & Alberta Compared', excerpt:'Three provincial tech streams compared. What each requires and how they interact with Express Entry.' },
{ file:'canada-rural-community-immigration-program-2027--w.jpg', category:'Professional Playbooks', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Canada Rural Community Immigration Program 2027 — What Nigerians Need to Know', excerpt:'5,500 PR slots, 14 communities, employer-driven pathway. What RCIP actually requires.' },
{ file:'canada-tech-visa-2026--the-honest-version-of-what-.jpg', category:'Professional Playbooks', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Canada Tech Visa 2026 — The Honest Version of What the Ads Are Selling', excerpt:'What Canada tech visa ads do not tell you. The actual NOC codes, CRS scores and requirements.' },
{ file:'cape-verde-remote-work-visa-2026-atlantic-island-b.jpg', category:'Professional Playbooks', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'SMEX Cape Verde',
  title:'Cape Verde Remote Work Visa 2026: Atlantic Island Base for African Digital Nomads', excerpt:'2-year remote work visa. What SMEX requires and what living in Cape Verde actually costs.' },
{ file:'france-talent-passport-2026.jpg', category:'Professional Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'france-visas.gouv.fr',
  title:'France Talent Passport 2026: The Multi-Track Visa for Skilled Africans', excerpt:'10 tracks, EUR 59,373 threshold, no French required at entry. 4-year permit, spouse works freely.' },
{ file:'germany-chancenkarte-2026.jpg', category:'Professional Playbooks', readTime:'14 min', evidenceStatus:'verified', sourceAuthority:'Federal Foreign Office Germany',
  title:'Germany Chancenkarte Visa 2026: The Easiest Path to German PR for African Professionals', excerpt:'65-point scoring system, EUR 1,091/month minimum funds, 18-month stay. No German required at entry.' },
{ file:'germany-chancenkarte-vs-canada-express-entry-2026-.jpg', category:'Professional Playbooks', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'Federal Foreign Office / IRCC',
  title:'Germany Chancenkarte vs. Canada Express Entry 2026: Which Is Right for African Tech Professionals?', excerpt:'Side-by-side comparison of two top routes for African tech professionals. Costs, timelines, requirements.' },
{ file:'japan-engineer-visa--mext-scholarship-2026--deep-d.jpg', category:'Professional Playbooks', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'Japanese Ministry of Foreign Affairs',
  title:'Japan Engineer Visa & MEXT Scholarship 2026 — Deep Dive for African Professionals', excerpt:'Engineer visa and MEXT JPY 117,000/month scholarship. What Japan requires from African applicants.' },
{ file:'mauritius-all-visas-nomad-guide-2026.jpg', category:'Professional Playbooks', readTime:'16 min', evidenceStatus:'verified', sourceAuthority:'EDB Mauritius',
  title:'Mauritius 2026: Every Visa Route and the 5-Year Passport Play', excerpt:'Six routes: Premium Visa, Occupation Permit, Investor, Student, Retirement, Residence Permit.' },
{ file:'mauritius-premium-visa-2026-live-and-work-remotely.jpg', category:'Professional Playbooks', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'EDB Mauritius',
  title:'Mauritius Premium Visa 2026: Live & Work Remotely from the Indian Ocean', excerpt:'1-year renewable remote work visa. What EDB Mauritius requires and what it does not give you.' },
{ file:'namibia-digital-nomad-visa-2026-southern-africa.jpg', category:'Professional Playbooks', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'Namibia Ministry of Home Affairs',
  title:'Namibia Digital Nomad Visa 2026: Southern Africa Remote Work Route', excerpt:'6-month extendable digital nomad visa. USD 2,000/month income threshold. What MHA requires.' },
{ file:'portugal-d3-highly-qualified-visa-2026-fast-track-.jpg', category:'Professional Playbooks', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'AIMA Portugal',
  title:'Portugal D3 Highly Qualified Visa 2026: Fast-Track Residence for Tech Specialists', excerpt:'Job contract or service agreement required. Permanent residence in 5 years. What AIMA requires.' },
{ file:'portugal-d7-passive-income-visa--nhr-tax-regime-20.jpg', category:'Professional Playbooks', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'AIMA Portugal',
  title:'Portugal D7 Passive Income Visa & NHR Tax Regime 2026 — Complete Playbook', excerpt:'D7 for passive income earners, NHR tax regime. What AIMA requires and what NHR actually gives you.' },
{ file:'saskatchewan-pnp-2026-the-post-graduation-pathway-.jpg', category:'Professional Playbooks', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'IRCC / SINP',
  title:'Saskatchewan PNP 2026: The Post-Graduation Pathway to Canadian Permanent Residence', excerpt:'+600 CRS points via SINP. Post-graduation and occupation-in-demand streams. What it requires.' },
{ file:'south-korea-kgsp-scholarship--e-7-work-visa-2026--.jpg', category:'Professional Playbooks', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'Korean Ministry of Education',
  title:'South Korea KGSP Scholarship & E-7 Work Visa 2026 — Deep Dive for African Applicants', excerpt:'KGSP KRW 900,000/month, E-7 work visa for specialists. What Korea requires from African applicants.' },
{ file:'spain-digital-nomad-visa--beckham-law-2026--the-co.jpg', category:'Professional Playbooks', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'Spanish Ministry of Interior',
  title:'Spain Digital Nomad Visa & Beckham Law 2026 — Complete Playbook for African Remote Workers', excerpt:'EUR 2,646/month threshold, Beckham Law 24% flat tax. What Spain requires from remote workers.' },
{ file:'uae-golden-visa--green-visa-2026--the-self-sponsor.jpg', category:'Professional Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'MOHRE / ICA UAE',
  title:'UAE Golden Visa & Green Visa 2026 — The Self-Sponsored Routes for African Professionals', excerpt:'Golden Visa 10-year and Green Visa 5-year. Self-sponsored routes and what each requires.' },
{ file:'uk-innovator-founder-2026.jpg', category:'Professional Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'UKVI gov.uk',
  title:'UK Innovator Founder Visa 2026: The Business Route to British Residency', excerpt:'Endorsement-based business visa. 3-year initial, ILR after 3 years. What UKVI requires.' },
{ file:'uk-skilled-worker-visa-2026--the-complete-playbook.jpg', category:'Professional Playbooks', readTime:'13 min', evidenceStatus:'verified', sourceAuthority:'UKVI gov.uk',
  title:'UK Skilled Worker Visa 2026 — The Complete Playbook for African Professionals', excerpt:'GBP 38,700 salary threshold, sponsor licence, Certificate of Sponsorship. Full process.' },

// ── Student Playbooks ─────────────────────────────────────────────────────────
{ file:'china-csc-scholarship-2026--full-application-guide.jpg', category:'Student Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'Chinese Scholarship Council',
  title:'China CSC Scholarship 2026 — Full Application Guide for African Students', excerpt:'CNY 3,500/month stipend, full tuition waiver. What the CSC application process requires.' },
{ file:'commonwealth-scholarships-2026-uk-funded-masters-a.jpg', category:'Student Playbooks', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'Commonwealth Scholarship Commission',
  title:'Commonwealth Scholarships 2026: UK-Funded Masters & PhD for Nigerian Students', excerpt:'GBP 1,347/month stipend, full tuition. What the CSC application process requires.' },
{ file:'daad-scholarships-for-nigerian-students-2026-germa.jpg', category:'Student Playbooks', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'DAAD Germany',
  title:'DAAD Scholarships for Nigerian Students 2026: Germany Government Funding Guide', excerpt:'EUR 934/month stipend, zero tuition. What DAAD requires from Nigerian applicants.' },
{ file:'erasmus-mundus-scholarships-for-african-students-2.jpg', category:'Student Playbooks', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'European Commission',
  title:'Erasmus Mundus Scholarships for African Students 2026: Fully Funded EU Masters', excerpt:'EUR 1,400/month stipend, full tuition, travel allowance. What the EC application requires.' },
{ file:'italy-dsu-need-blind-scholarship-2026-isee-zero-tu.jpg', category:'Student Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'DSU Toscana / INPS',
  title:'Italy DSU Need-Blind Scholarship 2026: ISEE, Zero Tuition & the EUR 7,000 Stipend', excerpt:'Need-blind ISEE assessment, zero tuition, EUR 7,000 annual stipend. What DSU requires.' },
{ file:'italy-dsu-scholarship.jpg', category:'Student Playbooks', readTime:'18 min', evidenceStatus:'verified', sourceAuthority:'DSU Toscana / INPS',
  title:'Italy DSU Scholarship: EUR 15,000-20,000/year in Free Benefits for Eligible Students', excerpt:'Tuition, accommodation, monthly stipend and meal allowance. Full application walkthrough.' },
{ file:'italy-dsu-vs-germany-public-universities-2026-zero.jpg', category:'Student Playbooks', readTime:'11 min', evidenceStatus:'verified', sourceAuthority:'DSU Toscana / Federal Foreign Office',
  title:'Italy DSU vs. Germany Public Universities 2026: Zero-Tuition Higher Education Breakdown', excerpt:'Side-by-side comparison of two zero-tuition routes. Costs, requirements and what each gives you.' },
{ file:'norway-free-university-2026--how-to-actually-apply.jpg', category:'Student Playbooks', readTime:'10 min', evidenceStatus:'verified', sourceAuthority:'UDI Norway',
  title:'Norway Free University 2026 — How to Actually Apply as a Nigerian Student', excerpt:'Free tuition at Norwegian public universities. What UDI and the universities actually require.' },
{ file:'uk-masters-cost-2026.jpg', category:'Student Playbooks', readTime:'12 min', evidenceStatus:'verified', sourceAuthority:'UKVI / HESA',
  title:'UK Masters True Cost 2026: What They Do Not Tell You About Studying in Britain', excerpt:'GBP 25-35k tuition, GBP 1,334/month London living costs. The full bill, sourced from HESA.' },
{ file:'university-of-saskatchewan-scholarships-2026-what-.jpg', category:'Student Playbooks', readTime:'9 min', evidenceStatus:'verified', sourceAuthority:'University of Saskatchewan',
  title:'University of Saskatchewan Scholarships 2026: What International Students Actually Get', excerpt:'What scholarships are available, what they cover and what the application process requires.' },

// ── Policy Updates ────────────────────────────────────────────────────────────
{ file:'australia-tsmit-2026.jpg', category:'Policy Updates', readTime:'7 min', evidenceStatus:'verified', sourceAuthority:'DHA Australia',
  title:'Australia TSMIT Increase 2024: New Minimum Salary for Sponsored Workers', excerpt:'AUD 73,150 new TSMIT — a 36% increase from AUD 53,900. What it means for sponsored workers.' },
{ file:'canada-sds-cancelled.jpg', category:'Policy Updates', readTime:'7 min', evidenceStatus:'verified', sourceAuthority:'IRCC Canada',
  title:'Canada SDS Program Cancelled: What Now for Nigerian Students?', excerpt:'SDS cancelled January 2026. What changes for Nigerian student visa applicants and what to do now.' },
{ file:'qatar-kafala-reform-2026.jpg', category:'Policy Updates', readTime:'8 min', evidenceStatus:'verified', sourceAuthority:'Qatar Ministry of Labour / ILO',
  title:'Qatar Kafala Reform 2024: What Actually Changed for Workers', excerpt:'What changed legally in Qatar\'s Kafala system in 2024 and what has not changed.' },
{ file:'uk-salary-threshold-2026.jpg', category:'Policy Updates', readTime:'7 min', evidenceStatus:'verified', sourceAuthority:'UKVI gov.uk',
  title:'UK Skilled Worker Salary Threshold Increase 2024: What Changed & What It Means', excerpt:'GBP 38,700 new threshold — a 48% increase from GBP 26,200. What it means for African applicants.' },
];

// ── CLI ───────────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
let targets = CARDS;

if (args.includes('--slug')) {
  const slug = args[args.indexOf('--slug') + 1];
  targets = CARDS.filter(c => c.file === slug);
  if (!targets.length) { console.error('No card found for slug: ' + slug); process.exit(1); }
} else if (!args.includes('--all')) {
  console.log('Usage: node scripts/generate-post-images.js [--all | --slug filename.jpg]');
  process.exit(0);
}

console.log('Generating ' + targets.length + ' images...');
for (const card of targets) save(card);
console.log('\nDone — ' + targets.length + ' image(s) written to public/assets/blog/');
