// Generates the static site (HTML files) from assets/works.json.
// Run: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const works = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/works.json'), 'utf8').replace(/^﻿/, ''));
const imgs = works.filter(w => w.type === 'image');
const vids = works.filter(w => w.type === 'video');

const EMAIL = 'lilyfaith072@gmail.com';
const PHONE = '+254 115 329 634';
const WA = 'https://wa.me/254115329634';

// Alt text / captions, in the same order as the images in works.json
const ALT = [
  "Peponi Road Wellness Center: 'Before 2027 Begins, Give Yourself Some Grace' reflection post",
  "Ora DMA: 'The Best Time to Plan Your 2027 Growth Is Now' campaign post",
  "My Leader Kenya: aspirants campaign financing and AI tools workshop poster",
  "Mybigorder: hiking backpack product post, Ksh 8,500",
  "Peponi Road Wellness Center: 'The best Christmas gift is being present' post",
  "Peponi Road Wellness Center: Happy Boxing Day post",
  "Ora DMA: 'Your customers are searching. Can they find you?' search visibility post",
  "Ora DMA: 'What does your business want for Christmas?' post",
  "Mybigorder: Double Root coffee product post, Ksh 2,500",
  "Ora DMA: 'Turn Christmas shoppers into customers' ad campaign post",
  "Orawebhost: 'Did you know?' website experience post",
  "Orawebhost: domain and hosting services overview post",
  "Ora DMA: 'Your website needs a Christmas glow-up' post",
  "Ora DMA: Christmas search visibility post",
  "Peponi Road Wellness Center: 'Not everyone feels merry during Christmas' awareness post",
  "Kelst Travel: 'Your next adventure awaits' travel post",
  "Mybigorder: Lavenderfresh multipurpose cleaner product post, Ksh 2,320",
  "Orawebhost: 'Domain name search and registration made easy' post",
  "Mybigorder: Knapsack sprayer product post, Ksh 3,200",
  "Mybigorder: Classic men's loafers product post, Ksh 4,999",
  "Mybigorder: elegant handbag set product post, Ksh 2,630.70",
  "Peponi Road Wellness Center: Merry Christmas greeting",
  "Mybigorder: Velvex foam hand wash product post, Ksh 2,650",
  "Mybigorder: Velvex foam hand wash product post, second layout",
  "Peponi Road Wellness Center: Happy New Year 2027 greeting",
  "ODS Viral: Happy Customer Service Week post",
  "ODS Viral: Happy Mashujaa Day post",
  "ODS Viral: Happy Mazingira Day post",
  "ODS Viral: social media marketing tool promo post",
  "Ora DMA: 'Great design gets attention' design services post",
  "Ora DMA: 'Your next customer could be one email away' email marketing post",
  "Ora DMA: search visibility post, second layout",
  "Ora DMA: 'Your business deserves more than just likes' social media post",
  "Oraventino: 'We plan and execute amazing events' poster",
  "Orawebhost: domain and hosting offer with 'Register today' button",
  "Orawebhost: domain and hosting offer, second layout",
  "Orawebhost: 'Get domain and hosting at 3,500' offer post",
  "Orawebhost: domain and hosting at 3,500, second layout",
  "Orawebhost: 'Own your domain at Ksh 1,500' post",
  "Orawebhost: 'Made easy' domain registration post, Ksh 1,500",
  "Peponi Road Wellness Center: addiction recovery awareness post",
  "Mybigorder: Legend fragrance set product post, Ksh 2,999",
  "Mybigorder: safety shoes product post, Ksh 3,500",
  "Mybigorder: Sta-Soft fabric softener product post, Ksh 105",
  "Peponi Road Wellness Center: 'Hello December' wellness post",
  "Orawebhost: 'Made easy' domain registration post, third layout",
];
if (ALT.length !== imgs.length) throw new Error(`ALT has ${ALT.length}, images ${imgs.length}`);
imgs.forEach((im, i) => { im.alt = ALT[i]; im.i = i; });

const BRANDS = [
  {
    slug: 'peponi-road-wellness', name: 'Peponi Road Wellness Center', short: 'Peponi Road',
    tags: ['Graphic Design', 'Social Media'], cover: 0,
    ids: [0, 4, 5, 14, 21, 24, 40, 44],
    intro: 'A wellness center does not post like a shop. These graphics had to feel warm and steady for people who may be having a hard season, while still looking professional and clearly belonging to one brand.',
    made: ['Seasonal greetings for Christmas, Boxing Day and New Year', 'Awareness posts about holiday loneliness and addiction recovery', 'One consistent layout: green palette, logo at the top, contact strip at the bottom'],
    note: 'The photography and soft colours do the talking; the text is kept short so each post reads in a few seconds.',
  },
  {
    slug: 'ora-dma', name: 'Ora DMA (Digital Marketing Agency)', short: 'Ora DMA',
    tags: ['Graphic Design', 'Campaign Design', 'Digital Marketing'], cover: 6,
    ids: [1, 6, 7, 9, 12, 13, 29, 30, 31, 32],
    intro: 'Marketing an agency means showing, in a single image, what the agency can do for someone else. These posts explain search visibility, social media, email marketing and design services in plain language.',
    made: ['Service posts for SEO, social media management, email marketing and design', 'A Christmas campaign series built around one question per post', 'Laptop and phone mock-ups that show the service instead of just naming it'],
    note: 'Every post ends with one clear button-style call to action and the agency contact line.',
  },
  {
    slug: 'mybigorder', name: 'Mybigorder', short: 'Mybigorder',
    tags: ['Graphic Design', 'E-commerce', 'Product Posts'], cover: 16,
    ids: [3, 8, 16, 18, 19, 20, 22, 23, 41, 42, 43],
    intro: 'Mybigorder promotes local brands online, so every product needs to look good, show its price and tell people how to order, all in one square post.',
    made: ['Product posts from coffee and cleaning supplies to shoes, bags and fragrance', 'A repeatable template: logo bar, clean product shot, price badge, website and phone number', 'Alternate layouts for the same product, such as the two Velvex versions'],
    note: 'The template keeps the feed consistent while each product gets its own colour and focus.',
  },
  {
    slug: 'ods-viral', name: 'ODS Viral', short: 'ODS Viral',
    tags: ['Graphic Design', 'Social Media', 'Brand Content'], cover: 28,
    ids: [25, 26, 27, 28],
    intro: 'ODS Viral is a social media marketing tool. Its feed mixes product promotion with moments the audience already cares about, such as national days and awareness weeks.',
    made: ['A product promo showing the platform across social networks', 'Happy Customer Service Week, Mashujaa Day and Mazingira Day posts', 'A consistent blue brand look with the logo and website on every post'],
    note: 'Seasonal posts keep the brand present between product announcements.',
  },
  {
    slug: 'orawebhost', name: 'Orawebhost', short: 'Orawebhost',
    tags: ['Graphic Design', 'Promotions', 'Web Hosting'], cover: 17,
    ids: [10, 11, 17, 34, 35, 36, 37, 38, 39, 45],
    intro: 'A hosting company sells something people cannot see, so the posts have to make domains and hosting feel simple and affordable: clear prices, one offer per post and a direct way to reach support.',
    made: ['Domain offers (a .co.ke domain at Ksh 1,500) and a domain and hosting bundle at Ksh 3,500', 'Several layouts of the same offer to rotate on the feed', 'An explainer post using a real website-experience statistic'],
    note: 'Green and blue keep it friendly and trustworthy, and the price is always the biggest thing on the page.',
  },
];
const OTHERS = [2, 15, 33]; // My Leader Kenya, Kelst Travel, Oraventino
const brandOf = {};
BRANDS.forEach(b => b.ids.forEach(i => { brandOf[i] = b; }));
OTHERS.forEach(i => { brandOf[i] = { slug: 'other', name: 'Other brands', short: 'Other brands' }; });
const assigned = Object.keys(brandOf).length;
if (assigned !== imgs.length) throw new Error(`brand map covers ${assigned} of ${imgs.length}`);

// ---------- helpers ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SITE = 'https://lilyfaith.vercel.app';
// Small 520px version for grids, cards and the hero; `full` gives the original (case-study hero only).
const img = (im, cls = '', lazy = true, full = false) => {
  const src = full ? im.file : im.file.replace('assets/work/', 'assets/thumb/');
  const w = full ? im.w : 520, h = full ? im.h : Math.round(im.h * 520 / im.w);
  return `<img src="/${src}" alt="${esc(im.alt)}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
};

const NAV = [['Work', '/#work'], ['Services', '/#services'], ['About', '/#about'], ['Process', '/#process']];
const head = (title, desc, path = '/', ogImg = 'assets/lilyfaith.jpg') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/${ogImg}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE}${path}">
<meta name="theme-color" content="#0C0C12">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
`;
const header = (cur) => `<header class="bar">
  <nav class="bar-nav" aria-label="Main">
    ${NAV.map(([t, h]) => `<a href="${h}"${cur === h ? ' aria-current="page"' : ''}>${t}</a>`).join('\n    ')}
  </nav>
  <a class="bar-name" href="/">Lilyfaith Wangari</a>
  <a class="bar-cta" href="/#contact">Contact</a>
</header>
`;
const footer = () => `<footer class="foot">
  <div class="foot-in">
    <p class="foot-name">Lilyfaith Wangari</p>
    <p class="foot-sub">Designer, social media manager and junior developer in Nairobi, Kenya.</p>
    <nav aria-label="Footer"><a href="/#work">Work</a><a href="/#services">Services</a><a href="/#about">About</a><a href="/#faq">FAQ</a><a href="/#contact">Contact</a></nav>
    <p class="foot-links"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${WA}" target="_blank" rel="noopener">WhatsApp</a></p>
    <p class="foot-copy">&copy; <span id="yr">2026</span> Lilyfaith Wangari</p>
  </div>
</footer>
<div class="lightbox" id="lb" role="dialog" aria-modal="true" aria-label="Design viewer" hidden>
  <button class="lb-close" aria-label="Close viewer">&times;</button>
  <button class="lb-nav prev" aria-label="Previous design">&#8249;</button>
  <figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption></figure>
  <button class="lb-nav next" aria-label="Next design">&#8250;</button>
</div>
<script src="/site.js"></script>
</body>
</html>
`;
const cta = (h = 'Have a project or a role in mind?', p = 'Tell me what you need. A short message is fine, you do not need a polished brief.') => `<section class="cta-band">
  <h2>${h}</h2>
  <p>${p}</p>
  <a class="btn" href="/contact/">Tell me about it</a>
</section>`;
const tile = (im, group, lazy = true) => `<a class="tile" href="/${im.file}" data-zoom="${group}" data-brand="${brandOf[im.i].slug}" aria-label="View: ${esc(im.alt)}">${img(im, '', lazy)}</a>`;

const write = (rel, html) => {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
};

// ---------- SHARED SECTIONS ----------
const HELLO = `<div class="portrait"><img src="/assets/lilyfaith.jpg" alt="Portrait of Lilyfaith Wangari smiling, with long dark curly hair and a black headband, wearing a black dress" width="800" height="1000" loading="lazy" decoding="async"><span class="hello-badge" aria-hidden="true">Hello!</span></div>`;

const SERVICES = [
  ['Social media management', 'Posts with a purpose. I plan content around real moments and give every post one clear thing for people to do.', ['Content planning', 'Campaign posts', 'Holiday and national-day content', 'Competitor research']],
  ['Graphic design', 'Designs that look professional and fit each brand. I build templates so a whole feed looks like it came from one hand.', ['Social media graphics', 'Posters and banners', 'Product posts', 'Ad creatives']],
  ['Web development', 'Websites and pages written by hand, then improved with AI tools where they save time.', ['HTML, CSS and JavaScript', 'PHP and Laravel', 'Databases', 'Responsive pages']],
  ['AI and automation', 'Using AI where it genuinely saves hours, and building automations that take repetitive work off your plate.', ['AI-assisted coding and debugging', 'Research and content with AI', 'Automations', 'AI agents']],
  ['Digital marketing support', 'The groundwork that makes the posts work: knowing the market, the competitors and the offer.', ['Market and competitor research', 'Promotion planning', 'Brand positioning support', 'Landing page visuals']],
  ['Event and awards support', 'Hands-on coordination that keeps people informed and turning up.', ['Nominee communication', 'Stakeholder engagement', 'Attendance follow-ups', 'Event coordination']],
];
const STATS = [[imgs.length, 'Designs in this portfolio'], [BRANDS.length + OTHERS.length, 'Brands designed for'], [BRANDS.length, 'Case studies'], [4, 'Skill areas']];
const STEPS = [
  ['Understand the job', 'Who is this for, what should they do next, and what does the brand already look like?'],
  ['Plan the content', 'Pick the format, set up the layout or template and decide the one call to action.'],
  ['Design or build it', 'Make it in Canva or in code. AI tools help me draft and debug faster.'],
  ['Check and deliver', 'Review it against the brand, test it, fix what is off and hand over the files.'],
];
const FAQ = [
  ['What can you help with?', 'Social media content and campaigns, brand graphics (posts, posters, ads), small websites and landing pages, and automations that save time.'],
  ['What do I need to send to get started?', 'The brand name, your logo and colours if you have them, what you want people to do, and when you need it. A short message is enough.'],
  ['Which tools do you use?', 'Canva for design; HTML, CSS, JavaScript, PHP and Laravel for the web; AI tools for coding, research and content.'],
  ['Where are you based?', 'Nairobi, Kenya. The quickest way to reach me is WhatsApp or email.'],
];
const BRAND_LINKS = [
  ...BRANDS.map(b => `<a class="chip" href="/work/${b.slug}/">${esc(b.name.replace(/ \(.*\)/, ''))}</a>`),
  '<span class="chip">Oraventino</span>', '<span class="chip">My Leader Kenya</span>', '<span class="chip">Kelst Travel</span>',
].join('\n    ');

const aboutTabs = () => `<div class="tabs" role="tablist" aria-label="About me">
      <button role="tab" id="t1" aria-controls="p1" aria-selected="true">My story</button>
      <button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">How I work</button>
      <button role="tab" id="t3" aria-controls="p3" aria-selected="false" tabindex="-1">Background</button>
    </div>
    <div role="tabpanel" id="p1" aria-labelledby="t1" class="panel">
      <p>I'm Lilyfaith Wangari, a designer, social media manager and junior developer in Nairobi. I studied Computer Science at Kiambu National Polytechnic (diploma, 2023 to 2026) and spent that time designing graphics and building websites alongside my classes.</p>
      <p>In September 2026 I joined Oracom Group, where I now make social media content, posters, ads and web pages for several brands at once: a wellness center, a hosting company, a digital marketing agency, a product marketplace and more.</p>
      <p>I like work where creative and technical skills meet. A good post needs a clear idea, a good layout and a plan for where it goes. A good website needs the same, plus code that works.</p>
    </div>
    <div role="tabpanel" id="p2" aria-labelledby="t2" class="panel" hidden>
      <p>I start with the job: who is this for, what should they do next, and what does the brand already look like. Then I design, check it against the brand and ship it.</p>
      <p>I use AI tools every day for coding, debugging, research and content. I treat what they produce as a first draft and review it before it goes anywhere.</p>
      <p>I keep work consistent by building templates, so a whole feed or website looks like it came from one hand, and by writing the call to action first so every post has a purpose.</p>
    </div>
    <div role="tabpanel" id="p3" aria-labelledby="t3" class="panel" hidden>
      <ol class="path">
        <li><span class="when">Sept 2026 to now</span><div><h3>Oracom Group, Nairobi</h3><p>Digital marketing, graphic design and web development. Social content and promotions for ODS Viral, Orawebhost and other brands. Support for the Digitally Fit Awards. Website features in HTML, CSS, JavaScript, PHP and Laravel.</p></div></li>
        <li><span class="when">2023 to 2026</span><div><h3>Diploma in Computer Science</h3><p>Kiambu National Polytechnic.</p></div></li>
        <li><span class="when">Ongoing</span><div><h3>Learning</h3><p>Certificate in AI for Business Professionals. Certificate in AI for Beginners. Free Google and AWS training courses.</p></div></li>
      </ol>
    </div>`;

const skillsGrid = () => `<div class="skill-grid">
    <div><h3>Design</h3><ul><li>Canva</li><li>Social media graphics</li><li>Posters and banners</li><li>Product posts</li></ul></div>
    <div><h3>Social media</h3><ul><li>Content planning</li><li>Campaign posts</li><li>Competitor research</li><li>Brand voice</li></ul></div>
    <div><h3>Web and code</h3><ul><li>HTML and CSS</li><li>JavaScript</li><li>PHP and Laravel</li><li>Databases</li></ul></div>
    <div><h3>AI and automation</h3><ul><li>AI-assisted coding</li><li>Research and content with AI</li><li>Automations</li><li>AI agents</li></ul></div>
  </div>`;

const contactBlock = () => `<div class="contact-grid">
  <form id="cform" class="form" novalidate>
    <label>Your name<input name="name" autocomplete="name" required></label>
    <label>Your email<input name="email" type="email" autocomplete="email" required></label>
    <label>What do you need?<textarea name="msg" rows="6" required></textarea></label>
    <button class="btn" type="submit">Send message</button>
    <p class="form-note" id="fnote" role="status">This opens your email app with the message ready to send.</p>
  </form>
  <div class="reach">
    <h3>Or reach me directly</h3>
    <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
    <p><a href="${WA}" target="_blank" rel="noopener">WhatsApp ${PHONE}</a></p>
    <p><a href="tel:+254115329634">${PHONE}</a></p>
    <p class="muted">Nairobi, Kenya</p>
  </div>
</div>`;

// ---------- HOME ----------
const FEATURED = [...BRANDS.flatMap(b => b.ids.slice(0, 2)), 33, 2];
const homeTiles = FEATURED.map((i, n) => tile(imgs[i], 'home', n >= 4)).join('\n    ');
const filterBtns = ['All', ...BRANDS.map(b => b.short), 'Other brands'];
const filterSlug = ['all', ...BRANDS.map(b => b.slug), 'other'];
const filterBar = `<div class="filters" id="filters" role="group" aria-label="Filter by brand">
    ${filterBtns.map((t, i) => `<button type="button" data-f="${filterSlug[i]}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('\n    ')}
  </div>`;

write('index.html', head('Lilyfaith Wangari | Designer, social media manager and junior developer in Nairobi', 'Lilyfaith Wangari designs brand visuals, runs social media and builds websites. Based in Nairobi, Kenya, available for work.') + header('/') + `<main id="main">
<section class="hero">
  <div class="hero-copy">
    <h1>Lilyfaith Wangari</h1>
    <p class="role">Designer, Social Media Manager &amp; Junior Developer</p>
    <p class="lead">I help brands look professional and get noticed: posts that have a plan behind them, graphics that match the brand, and websites that work. I use AI tools to move faster and still write code by hand. Based in Nairobi, available for work.</p>
    <div class="actions">
      <a class="btn" href="#work">See the work</a>
      <a class="btn ghost" href="#contact">Start a conversation</a>
    </div>
  </div>
  <div class="collage" aria-hidden="true">
    ${img(imgs[17], 'c1', false)}${img(imgs[0], 'c2', false)}${img(imgs[28], 'c3', false)}
  </div>
</section>

<section class="stats" aria-label="At a glance">
  ${STATS.map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join('\n  ')}
</section>

<section id="work" class="sec" aria-labelledby="wk">
  <h2 id="wk">Selected <span class="hl">Work</span></h2>
  <p class="sub">Brand campaigns, product posts and promotions I have designed. Filter by brand, or open a brand to read how the work came together.</p>
  ${filterBar}
  <div class="gallery" id="gallery">
    ${homeTiles}
  </div>
  <p class="more"><a class="btn ghost" href="/work/">See all ${imgs.length} designs</a></p>
</section>

<section id="services" class="sec" aria-labelledby="sv">
  <h2 id="sv">What <span class="hl">I do</span></h2>
  <p class="sub">Most people need the whole chain: an idea, a design and a place to publish it. Here is what I can take on, and what is inside each one.</p>
  <div class="svc-grid">
    ${SERVICES.map(([t, d, li]) => `<article class="svc"><h3>${t}</h3><p>${d}</p><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('\n    ')}
  </div>
  <div class="nudge">
    <div><h3>Not sure where you fit?</h3><p>Most projects start with a conversation, not a package. Tell me what you are trying to do and we will work out what you need.</p></div>
    <a class="btn" href="#contact">Start a conversation</a>
  </div>
</section>

<section id="about" class="sec about" aria-labelledby="ab">
  <h2 id="ab">About <span class="hl">me</span></h2>
  <div class="about-grid">
    <aside class="about-card">
      ${HELLO}
      <h3>Lilyfaith Wangari</h3>
      <p class="role small">Designer, Social Media Manager &amp; Junior Developer</p>
      <p class="muted">Nairobi, Kenya</p>
    </aside>
    <div class="about-main">
      ${aboutTabs()}
    </div>
  </div>
</section>

<section class="sec" aria-labelledby="br">
  <h2 id="br">Brands I have <span class="hl">designed for</span></h2>
  <p class="sub">Brands I make content for at Oracom Group.</p>
  <div class="chips">
    ${BRAND_LINKS}
  </div>
</section>

<section id="process" class="sec" aria-labelledby="pr">
  <h2 id="pr">How I <span class="hl">work</span></h2>
  <ol class="steps">
    ${STEPS.map(([t, d], i) => `<li><span class="n">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('\n    ')}
  </ol>
</section>

<section id="skills" class="sec" aria-labelledby="sk">
  <h2 id="sk">Tools and <span class="hl">skills</span></h2>
  ${skillsGrid()}
</section>

<section id="faq" class="sec narrow" aria-labelledby="fq">
  <h2 id="fq">Common <span class="hl">questions</span></h2>
  <div class="faq">
    ${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n    ')}
  </div>
</section>

<section id="contact" class="sec contact" aria-labelledby="ct">
  <h2 id="ct">Let's <span class="hl">talk</span></h2>
  <p class="sub">Have a project, or a role you think I would fit? Send a message. You do not need a polished brief.</p>
  ${contactBlock()}
</section>
</main>
` + footer());

// ---------- WORK INDEX ----------
const brandCards = BRANDS.map(b => `<article class="pcard">
    <a href="/work/${b.slug}/" class="pcard-img">${img(imgs[b.cover])}</a>
    <h3><a href="/work/${b.slug}/">${esc(b.name)}</a></h3>
    <p class="tags">${b.tags.join(' &middot; ')}</p>
    <p class="pcard-n">${b.ids.length} designs</p>
  </article>`).join('\n  ');
write('work/index.html', head('Work | Lilyfaith Wangari', `${imgs.length} brand designs and campaigns by Lilyfaith Wangari: social media posts, posters and promotions.`, '/work/') + header('/work/') + `<main id="main">
<section class="page-head">
  <h1>Selected <span class="hl">Work</span></h1>
  <p>Branding, campaigns, product posts and promotions for brands I work with at Oracom Group. Every project starts with a different job to do, which is why I like this work.</p>
</section>
<section class="projects" aria-label="Projects">
  ${brandCards}
</section>
<section class="sec" aria-labelledby="allh">
  <h2 id="allh">All ${imgs.length} <span class="hl">designs</span></h2>
  ${filterBar}
  <div class="gallery" id="gallery">
    ${imgs.map(im => tile(im, 'all')).join('\n    ')}
  </div>
  ${vids.length ? `<p class="vids">Videos: ${vids.map((v, i) => `<a href="https://drive.google.com/file/d/${v.id}/view" target="_blank" rel="noopener">Watch video ${i + 1}</a>`).join(', ')}</p>` : ''}
</section>
${cta('Want something like this for your brand?')}
</main>
` + footer());

// ---------- CASE STUDIES ----------
BRANDS.forEach((b, bi) => {
  const next = BRANDS[(bi + 1) % BRANDS.length];
  const prev = BRANDS[(bi + BRANDS.length - 1) % BRANDS.length];
  const pieces = b.ids.map(i => imgs[i]);
  write(`work/${b.slug}/index.html`, head(`${b.name} | Lilyfaith Wangari`, `${b.name}: ${b.tags.join(', ')}. ${b.intro}`, `/work/${b.slug}/`, imgs[b.cover].file) + header('/work/') + `<main id="main">
<article class="case">
  <header class="case-head">
    <p class="crumb"><a href="/work/">&larr; All work</a></p>
    <h1>${esc(b.name)}</h1>
    <p class="tags big">${b.tags.join(' &middot; ')}</p>
  </header>
  <div class="case-hero">${img(imgs[b.cover], '', false, true)}</div>
  <div class="case-body">
    <p class="lead-serif">${esc(b.intro)}</p>
    <h2>What I made</h2>
    <ul class="made">${b.made.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
    <p>${esc(b.note)}</p>
    <p class="meta">${pieces.length} designs &middot; Made at Oracom Group</p>
  </div>
  <h2 class="gal-h">The designs</h2>
  <div class="gallery" id="gallery">
    ${pieces.map(im => tile(im, 'case')).join('\n    ')}
  </div>
  <nav class="pager" aria-label="More projects">
    <a href="/work/${prev.slug}/"><span>Previous</span>${esc(prev.short)}</a>
    <a href="/work/${next.slug}/"><span>Next</span>${esc(next.short)}</a>
  </nav>
</article>
${cta()}
</main>
` + footer());
});

// ---------- ABOUT / CONTACT (kept so older links still work) ----------
write('about/index.html', head('About | Lilyfaith Wangari', 'Lilyfaith Wangari is a Computer Science graduate and designer, social media manager and junior developer working at Oracom Group in Nairobi.', '/about/') + header('/about/') + `<main id="main">
<section class="page-head"><h1>About <span class="hl">me</span></h1></section>
<section class="sec about" style="padding-top:0">
  <div class="about-grid">
    <aside class="about-card">${HELLO}<h3>Lilyfaith Wangari</h3><p class="role small">Designer, Social Media Manager &amp; Junior Developer</p><p class="muted">Nairobi, Kenya</p></aside>
    <div class="about-main">${aboutTabs()}</div>
  </div>
</section>
<section class="sec"><h2>Tools and <span class="hl">skills</span></h2>${skillsGrid()}</section>
${cta()}
</main>
` + footer());
write('contact/index.html', head('Contact | Lilyfaith Wangari', 'Get in touch with Lilyfaith Wangari for design, social media or web development work. Nairobi, Kenya.', '/contact/') + header('/contact/') + `<main id="main">
<section class="page-head"><h1>Let's <span class="hl">talk</span></h1><p>Have a project, or a role you think I would fit? Send a message. You do not need a polished brief.</p></section>
<section class="sec" style="padding-top:0">${contactBlock()}</section>
</main>
` + footer());

console.log('built: home, work, about, contact +', BRANDS.length, 'case studies');
