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
const img = (im, cls = '', lazy = true) => `<img src="/${im.file}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}"${lazy ? ' loading="lazy"' : ''} decoding="async"${cls ? ` class="${cls}"` : ''}>`;

const NAV = [['Home', '/'], ['Work', '/work/'], ['About', '/about/']];
const head = (title, desc, path = '/') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:image" content="/${imgs[BRANDS[4].cover].file}">
<meta name="theme-color" content="#1E1E22">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Hanken+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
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
  <a class="bar-cta" href="/contact/"${cur === '/contact/' ? ' aria-current="page"' : ''}>Contact</a>
</header>
`;
const footer = () => `<footer class="foot">
  <div class="foot-in">
    <p class="foot-name">Lilyfaith Wangari</p>
    <p class="foot-sub">Designer, social media manager and junior developer in Nairobi, Kenya.</p>
    <nav aria-label="Footer"><a href="/work/">Work</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav>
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
const tile = (im, group) => `<a class="tile" href="/${im.file}" data-zoom="${group}" data-brand="${brandOf[im.i].slug}" aria-label="View: ${esc(im.alt)}">${img(im)}</a>`;

const write = (rel, html) => {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
};

// ---------- HOME ----------
const carousel = BRANDS.map(b => `<article class="slide">
    <a href="/work/${b.slug}/" class="slide-img" tabindex="-1" aria-hidden="true">${img(imgs[b.cover], '', false)}</a>
    <h3><a href="/work/${b.slug}/">${esc(b.short)}</a></h3>
    <p class="tags">${b.tags.join(' &middot; ')}</p>
    <a class="btn ghost light" href="/work/${b.slug}/">Learn more<span class="sr"> about ${esc(b.short)}</span></a>
  </article>`).join('\n  ');

const toolkit = [
  ['Design', 'Social media posts, posters, ads, product posts and seasonal campaigns that match each brand. I work mainly in Canva and build repeatable templates so a whole feed looks consistent.'],
  ['Social media', 'Content planning around real moments (holidays, national days, product launches), campaign posts with one clear call to action, and competitor research to see what is already working.'],
  ['Web and code', 'Websites written in HTML, CSS, JavaScript and PHP, with Laravel and databases for bigger builds. I write code by hand and use AI to move faster.'],
  ['AI and automation', 'AI tools for coding, debugging, research and content, plus automations and AI agents that take repetitive tasks off someone\'s plate.'],
];

write('index.html', head('Lilyfaith Wangari | Designer, social media manager and junior developer in Nairobi', 'Lilyfaith Wangari designs brand visuals, runs social media and builds websites. Based in Nairobi, Kenya, available for work.') + header('/') + `<main id="main">
<section class="intro">
  <h1>Lilyfaith Wangari is a designer, social media manager &amp; junior developer based in Nairobi.</h1>
</section>

<section class="dark band" aria-labelledby="sel">
  <h2 id="sel">Selected Work</h2>
  <p class="band-p">Brand campaigns, product posts and promotions I have designed. Each project has its own page.</p>
  <div class="carousel-wrap">
    <button class="car-btn prev" aria-label="Scroll work left">&#8592;</button>
    <div class="carousel" id="carousel" tabindex="0" aria-label="Selected projects">
  ${carousel}
    </div>
    <button class="car-btn next" aria-label="Scroll work right">&#8594;</button>
  </div>
  <p class="band-more"><a class="link-light" href="/work/">See all ${imgs.length} designs</a></p>
</section>

<section class="toolkit" aria-labelledby="tk">
  <div class="tk-copy">
    <h2 id="tk">My Creative Toolkit</h2>
    <p>I wear a few hats. Sometimes I am the designer, sometimes the social media manager, sometimes the person building the page. Usually it is a mix of all three.</p>
    <a class="btn ghost" href="/contact/">Let's connect</a>
  </div>
  <div class="tk-list">
    ${toolkit.map(([t, d]) => `<details><summary>${t}</summary><p>${d}</p></details>`).join('\n    ')}
  </div>
</section>

<section class="human" aria-labelledby="hb">
  <div class="human-copy">
    <h2 id="hb">The Human Behind the Screen</h2>
    <p>Hi, I'm Lilyfaith, a Computer Science graduate who has been designing graphics and building websites alongside my studies. Since September 2026 I have been doing it for real at Oracom Group, making posts, posters and web pages for several brands at once.</p>
    <p>I like the place where creative and technical work meet: a campaign that looks good and has a plan behind it, or a page that is both well designed and well built.</p>
    <a class="btn ghost" href="/about/">More about me</a>
  </div>
  <div class="hello" aria-hidden="true"><svg viewBox="0 0 200 200"><path d="M100 8c14 0 22 14 34 20 13 7 30 2 38 14 8 12-1 27 2 41 3 14 18 24 16 38-2 14-19 19-27 30-8 11-6 29-18 36-12 6-26-5-40-6s-28 11-40 5c-12-7-9-25-17-36-8-11-25-16-27-30-2-14 13-24 16-38 3-14-6-29 2-41 8-12 25-7 38-14C78 22 86 8 100 8z" fill="currentColor"/></svg><span>Hello!</span></div>
</section>

${cta()}
</main>
` + footer());

// ---------- WORK INDEX ----------
const brandCards = BRANDS.map(b => `<article class="pcard">
    <a href="/work/${b.slug}/" class="pcard-img">${img(imgs[b.cover])}</a>
    <h3><a href="/work/${b.slug}/">${esc(b.name)}</a></h3>
    <p class="tags">${b.tags.join(' &middot; ')}</p>
    <p class="pcard-n">${b.ids.length} designs</p>
  </article>`).join('\n  ');
const filterBtns = ['All', ...BRANDS.map(b => b.short), 'Other brands'];
const filterSlug = ['all', ...BRANDS.map(b => b.slug), 'other'];
write('work/index.html', head('Work | Lilyfaith Wangari', `${imgs.length} brand designs and campaigns by Lilyfaith Wangari: social media posts, posters and promotions.`) + header('/work/') + `<main id="main">
<section class="page-head">
  <h1>Selected Work</h1>
  <p>Branding, campaigns, product posts and promotions for brands I work with at Oracom Group. Every project starts with a different job to do, which is why I like this work.</p>
</section>
<section class="projects" aria-label="Projects">
  ${brandCards}
</section>
<section class="all" aria-labelledby="allh">
  <h2 id="allh">All ${imgs.length} designs</h2>
  <div class="filters" id="filters" role="group" aria-label="Filter by brand">
    ${filterBtns.map((t, i) => `<button type="button" data-f="${filterSlug[i]}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('\n    ')}
  </div>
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
  write(`work/${b.slug}/index.html`, head(`${b.name} | Lilyfaith Wangari`, `${b.name}: ${b.tags.join(', ')}. ${b.intro}`) + header('/work/') + `<main id="main">
<article class="case">
  <header class="case-head">
    <p class="crumb"><a href="/work/">&larr; All work</a></p>
    <h1>${esc(b.name)}</h1>
    <p class="tags big">${b.tags.join(' &middot; ')}</p>
  </header>
  <div class="case-hero">${img(imgs[b.cover], '', false)}</div>
  <div class="case-body">
    <p class="lead">${esc(b.intro)}</p>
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

// ---------- ABOUT ----------
write('about/index.html', head('About | Lilyfaith Wangari', 'Lilyfaith Wangari is a Computer Science graduate and designer, social media manager and junior developer working at Oracom Group in Nairobi.') + header('/about/') + `<main id="main">
<section class="page-head">
  <h1>Who is Lilyfaith?</h1>
</section>
<section class="about-grid">
  <div class="about-side">
    <div class="hello big" aria-hidden="true"><svg viewBox="0 0 200 200"><path d="M100 8c14 0 22 14 34 20 13 7 30 2 38 14 8 12-1 27 2 41 3 14 18 24 16 38-2 14-19 19-27 30-8 11-6 29-18 36-12 6-26-5-40-6s-28 11-40 5c-12-7-9-25-17-36-8-11-25-16-27-30-2-14 13-24 16-38 3-14-6-29 2-41 8-12 25-7 38-14C78 22 86 8 100 8z" fill="currentColor"/></svg><span>Hello!</span></div>
  </div>
  <div class="about-main">
    <div class="tabs" role="tablist" aria-label="About me">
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
      <p>I keep my work consistent by building templates, so a whole feed or website looks like it came from one hand, and by writing the call to action first so every post has a purpose.</p>
    </div>
    <div role="tabpanel" id="p3" aria-labelledby="t3" class="panel" hidden>
      <ol class="path">
        <li><span class="when">Sept 2026 to now</span><div><h3>Oracom Group, Nairobi</h3><p>Digital marketing, graphic design and web development. Social content and promotions for ODS Viral, Orawebhost and other brands. Support for the Digitally Fit Awards. Website features in HTML, CSS, JavaScript, PHP and Laravel.</p></div></li>
        <li><span class="when">2023 to 2026</span><div><h3>Diploma in Computer Science</h3><p>Kiambu National Polytechnic.</p></div></li>
        <li><span class="when">Ongoing</span><div><h3>Learning</h3><p>Certificate in AI for Business Professionals. Certificate in AI for Beginners. Free Google and AWS training courses.</p></div></li>
      </ol>
    </div>
  </div>
</section>
<section class="skills" aria-labelledby="sk">
  <h2 id="sk">Tools and skills</h2>
  <div class="skill-grid">
    <div><h3>Design</h3><ul><li>Canva</li><li>Social media graphics</li><li>Posters and banners</li><li>Product posts</li></ul></div>
    <div><h3>Social media</h3><ul><li>Content planning</li><li>Campaign posts</li><li>Competitor research</li><li>Brand voice</li></ul></div>
    <div><h3>Web and code</h3><ul><li>HTML and CSS</li><li>JavaScript</li><li>PHP and Laravel</li><li>Databases</li></ul></div>
    <div><h3>AI and automation</h3><ul><li>AI-assisted coding</li><li>Research and content with AI</li><li>Automations</li><li>AI agents</li></ul></div>
  </div>
</section>
${cta()}
</main>
` + footer());

// ---------- CONTACT ----------
write('contact/index.html', head('Contact | Lilyfaith Wangari', 'Get in touch with Lilyfaith Wangari for design, social media or web development work. Nairobi, Kenya.') + header('/contact/') + `<main id="main">
<section class="page-head">
  <h1>Let's work together.</h1>
  <p>Have a project that needs a creative brain, a role to discuss, or an idea that is somewhere between "what if" and "how do we make this"? Send a message. You do not need a polished brief.</p>
</section>
<section class="contact-grid">
  <form id="cform" class="form" novalidate>
    <label>Your name<input name="name" autocomplete="name" required></label>
    <label>Your email<input name="email" type="email" autocomplete="email" required></label>
    <label>What do you need?<textarea name="msg" rows="6" required></textarea></label>
    <button class="btn" type="submit">Send message</button>
    <p class="form-note" id="fnote" role="status">This opens your email app with the message ready to send.</p>
  </form>
  <div class="reach">
    <h2>Or reach me directly</h2>
    <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
    <p><a href="${WA}" target="_blank" rel="noopener">WhatsApp ${PHONE}</a></p>
    <p><a href="tel:+254115329634">${PHONE}</a></p>
    <p class="muted">Nairobi, Kenya</p>
  </div>
</section>
</main>
` + footer());

console.log('built: home, work, about, contact +', BRANDS.length, 'case studies');
