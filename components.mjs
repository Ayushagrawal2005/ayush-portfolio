import { person, projects, background, skills } from './data.mjs';
import { icon, ornament } from './art.mjs';

const external = 'target="_blank" rel="noopener noreferrer"';
const arrow = `<span class="arrow">${icon('arrow')}</span>`;
const link = (href, label, attr = '') => `<a class="action" href="${href}" ${attr}>${label}${arrow}</a>`;
const button = (href, label, attr = '') =>
  `<a class="pill" href="${href}" ${attr}><span data-roll>${label}</span></a>`;
const reveal = 'data-reveal';

function header(root) {
  const quick =
    button(root + 'assets/' + person.resume, 'Download CV', 'download') +
    button(person.github, 'GitHub', external);
  const home = root + '#hero-section';
  return `<a class="skip" href="#main">Skip to content</a>
  <nav class="nav" aria-label="Main">
    <div class="bar"><a href="${home}" aria-label="Ayush Agrawal, home">${person.short}</a>
      <button class="toggle" type="button" aria-expanded="false" aria-controls="links" aria-label="Open menu"><i></i><i></i><i></i></button>
    </div>
    <div id="links" inert><div class="menu-list">
      ${button(root + '#bio-section', 'About Me')}
      ${button(root + '#services', 'Skills')}
      ${button(root + 'work/', 'Projects')}
      ${button(root + '#contact', 'Contact')}
      <div class="mobile-quick">${quick}</div>
    </div></div>
  </nav>
  <aside class="quick" aria-label="Profile links">${quick}</aside>`;
}

function footer(root) {
  return `<footer><div class="wrap footer-row">
    <h2>Software,<br>data and<br>applied AI.</h2>
    <div><h3>/Quick links</h3><div class="foot-links">
      ${button(root + '#hero-section', 'Home')}
      ${button(root + '#bio-section', 'About Me')}
      ${button(root + '#services', 'Skills')}
      ${button(root + 'work/', 'Work')}
      ${button(root + 'blog/', 'Notes')}
      ${button(root + '#contact', 'Contact')}
    </div></div>
    <div><h3>/Contact</h3><a class="plain" href="mailto:${person.email}">${person.email}</a></div>
  </div>
  <div class="signature" aria-hidden="true"><svg viewBox="0 0 1200 260" width="1200" height="260"><text y="258" x="0" textLength="1200" lengthAdjust="spacingAndGlyphs">AYUSH</text></svg></div></footer>`;
}

export function page(root, title, description, main, isHome = false) {
  return `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#faf7f3">
  <title>${title} — ${person.name}</title>
  <meta name="description" content="${description}">
  <meta name="author" content="${person.name}">
  <link rel="icon" href="${root}assets/mark.svg" type="image/svg+xml">
  <link rel="preload" as="font" href="${root}assets/archivo.woff2" type="font/woff2" crossorigin>
  ${isHome ? '<link rel="preload" as="image" href="./assets/ayush-agrawal-headshot.webp">' : ''}
  <link rel="stylesheet" href="${root}assets/style.css">
  <script src="${root}assets/site.js" defer></script>
</head><body>
  ${header(root)}
  <main id="main">${main}</main>
  ${footer(root)}
</body></html>`;
}

function contact() {
  const social = [
    ['github', 'GitHub', person.github],
    ['linkedin', 'LinkedIn', person.linkedin],
    ['email', 'Email Ayush', 'mailto:' + person.email],
    ['phone', 'Call +91 73884 34506', 'tel:' + person.phone],
  ];
  return `<section class="wrap block contact" id="contact">
    <div class="contact-copy" ${reveal}>
      <div><h2>Let’s talk.</h2>
      <p>Have an AI or machine learning internship in mind? Send me a note.</p></div>
      <div class="social">${social.map(([type, label, url]) => `<a href="${url}" aria-label="${label}" title="${label}" ${url.startsWith('http') ? external : ''}>${icon(type)}</a>`).join('')}</div>
    </div>
    <div class="contact-panel" ${reveal}>
      <form action="mailto:${person.email}" method="post" enctype="text/plain">
        <label>Name<input name="name" autocomplete="name" placeholder="Enter your name" maxlength="80" required></label>
        <label>Email<input name="email" autocomplete="email" type="email" placeholder="Enter your email" maxlength="160" required></label>
        <label>Your message<textarea name="message" placeholder="Tell me about the opportunity" maxlength="1200" required></textarea></label>
        <button class="pill" type="submit"><span data-roll>Open email draft</span></button>
      </form>
      <p role="status" class="mail-status" hidden>Send your message in your email app. If it didn’t open, email <a href="mailto:${person.email}">${person.email}</a>.</p>
    </div>
  </section>`;
}

export function home() {
  return `<div class="home">
    <div class="intro">
      <section id="hero-section" class="hero wrap">
        <div class="headline">
          ${ornament('star')}
          <h1><span>Software</span> <span>Engineer</span></h1>
          ${ornament('bolt')}
        </div>
        <div class="hero-end"><p class="year">©${new Date().getFullYear()}</p><p class="since">/Building since 2024</p></div>
      </section>
      <div class="portrait" role="img" aria-label="Ayush Agrawal">
        <div class="portrait-float"><div class="portrait-tilt"><div class="portrait-flip">
          <div class="portrait-face"><img src="./assets/ayush-agrawal-headshot.webp" width="1122" height="1402" alt="" fetchpriority="high"></div>
          <div class="portrait-face"><img src="./assets/ayush-agrawal.webp" width="1122" height="1402" alt=""></div>
        </div></div></div>
      </div>
      <section class="bio wrap" id="bio-section">
        <div class="portrait-landing" aria-hidden="true"></div>
        <div class="bio-left"><h2 ${reveal}>Hey!</h2>
          <p ${reveal}>I’m Ayush Agrawal, a computer science student at IILM University in Greater Noida, India.</p>
        </div>
        <div class="bio-right" ${reveal}>
          <p>I build web apps that use machine learning to prioritize rural consultations, analyze images and help developers understand code.</p>
          <p>I’m looking for an AI or machine learning internship where I can work on data preparation, model evaluation and deployment.</p>
          ${link('#contact', 'Get in touch')}
        </div>
      </section>
    </div>
    <section class="statement" aria-label="How I work"><p>A prediction starts long before the API call. I turn raw data into features, train models in Python, and test how they handle inputs they’ve never seen.</p></section>
    <section id="services" class="wrap skills">
      <h2 ${reveal}>Skills</h2>
      <div>${skills.map(([name, ...tags]) => `<div class="skill" ${reveal}><h3>${name}</h3><ul>${tags.map((t) => `<li>${t}</li>`).join('')}</ul></div>`).join('')}</div>
    </section>
    <section id="projects" class="wrap block">
      <div class="section-top" ${reveal}><h2>Featured<br>Projects</h2>${link('./work/', 'View All Work')}</div>
      ${projectGrid(
        './',
        ['clinic', 'cert', 'face', 'pilot'].map((kind) => projects.find((p) => p.kind === kind)),
      )}
    </section>
    <section class="wrap block">
      <h2 ${reveal}>Background</h2>
      <div class="background-grid">${background
        .map(
          ({ icon: type, title, caption, copy, link }, i) => `
        <article class="background-card" style="--i:${i}" ${reveal}>
          <p>${copy}</p><div class="source"><span>${icon(type)}</span><div><h3>${title}</h3>${link ? `<a href="${link}" ${external}>${caption} ↗</a>` : `<p>${caption}</p>`}</div></div>
        </article>`,
        )
        .join('')}
      </div>
    </section>
    <section class="wrap block"><h2 ${reveal}>Thoughts</h2>
      <div class="notes-grid">
        ${projects
          .slice(0, 2)
          .map((p) => noteCard('./', p))
          .join('')}
        <div class="more-notes" ${reveal}><p>Notes on the data, models and decisions behind my projects.</p>${link('./blog/', 'View All Notes')}</div>
      </div>
    </section>
    ${contact()}
  </div>`;
}

// The supplied demo shows one filtered prediction, not model performance metrics.
const analysisRows = [
  ['😊', 'Happy', 8, '#00ffc4'],
  ['😢', 'Sad', 15, '#01d6ff'],
  ['😠', 'Angry', 11, '#ff4b56'],
  ['😨', 'Fear', 13, '#ff8a00'],
  ['😲', 'Surprise', 18, '#ffdb03'],
  ['🤢', 'Disgust', 27, '#bb46ff'],
  ['😐', 'Neutral', 8, '#8a8990'],
];
function emotionPanel() {
  return `<div class="emotion-panel">
    <div class="emotion-title"><svg viewBox="0 0 24 24" fill="none" stroke="#00ffd0" stroke-width="2" stroke-linejoin="round"><path d="M1 12h5l3-10 5 20 3-10h6"/></svg>Emotion Analysis</div>
    ${analysisRows
      .map(
        ([emoji, name, value, color]) => `<div class="emotion-row">
      <span>${emoji}</span><b>${name}</b><i><i style="width:${value}%;background:${color}"></i></i><span>${value}%</span>
    </div>`,
      )
      .join('')}
    <div class="emotion-caption">Confidence below threshold – result filtered</div>
  </div>`;
}

function cover(root, p, eager = false) {
  const loading = eager ? 'eager' : 'lazy';
  let content;
  if (p.screenshot) {
    content = `<img class="screen" src="${root}assets/${p.screenshot}" alt="${p.alt}" decoding="async" loading="${loading}">`;
  } else if (p.kind === 'face') {
    content = emotionPanel();
  } else {
    content = `<div class="scam-poster"><div><strong>ScamIntelli</strong><span>Text classification API</span></div>
        <img src="${root}assets/wave.svg" alt="" loading="${loading}"></div>`;
  }
  return `<div class="cover ${p.kind}" ${eager ? '' : 'aria-hidden="true"'}><div class="artwork">${content}</div></div>`;
}

function projectGrid(root, entries) {
  return `<div class="work-grid">${entries
    .map(
      (p) => `<a href="${root}work/${p.slug}/" class="project" ${reveal}>
    ${cover(root, p)}<h3>${p.name}</h3><p>${p.subtitle}</p></a>`,
    )
    .join('')}</div>`;
}

function noteImage(root, p, eager = false) {
  const img = {
    clinic: 'worker.jpg',
    scam: 'tunnel.svg',
    face: 'ayush-agrawal.webp',
    cert: 'tower.svg',
    pilot: 'copilot.png',
  }[p.kind];
  return `<img class="editorial ${p.kind}-art" src="${root}assets/${img}" alt="" loading="${eager ? 'eager' : 'lazy'}">`;
}

function noteCard(root, p) {
  const { slug, title, topic, teaser } = p.note;
  return `<a class="note-card" href="${root}blog/${slug}/" ${reveal}>
    ${noteImage(root, p)}<div><span>${topic}</span><h3>${title}</h3><p>${teaser}</p></div>
  </a>`;
}

export function listing(isBlog) {
  const name = isBlog ? 'Technical<br>Notes' : 'Software &amp; AI<br>Projects';
  const desc = isBlog
    ? 'What I learned about evaluating classifiers, working with scanned documents and serving models through APIs.'
    : 'Software and machine learning projects in telemedicine, developer tools, computer vision, credential verification and fraud detection.';
  return `<section class="wrap listing ${isBlog ? 'narrow' : ''}">
    <div class="list-intro"><h1>${name}</h1><p>${desc}</p></div>
    ${isBlog ? `<div class="notes-grid">${projects.map((p) => noteCard('../', p)).join('')}</div>` : projectGrid('../', projects)}
  </section>`;
}

const textBlock = ([title, ...lines]) =>
  `<section class="copy" ${reveal}><h2>${title}</h2>${lines.map((l) => `<p>${l}</p>`).join('')}</section>`;
const others = (p) => {
  const i = projects.indexOf(p);
  return [...projects.slice(i + 1), ...projects.slice(0, i)];
};

function caseVisual(p) {
  if (p.kind === 'clinic')
    return `<div class="photo-pair" ${reveal}>
    <img alt="An ASHA worker at a community health center" src="../../assets/worker.jpg" loading="lazy">
    <img alt="Patients waiting at the rural clinic" src="../../assets/patient.jpg" loading="lazy">
  </div>`;
  return `<figure class="workflow ${p.kind}" ${reveal}>
    <figcaption>${p.name} <span>/ How it works</span></figcaption>
    <ol>${p.steps.map((step) => `<li>${step}</li>`).join('')}</ol></figure>`;
}

export function projectPage(p) {
  return `<article class="wrap narrow detail">
    <h1>${p.name}</h1>
    <div class="meta"><div class="fields">
      <div><span>Category</span>${p.category}</div>
      <div><span>Technology</span>${p.stack}</div>
      ${link(person.github + '/' + p.repo, 'GitHub', external)}</div>
      <p>${p.intro}</p>
    </div>
    ${cover('../../', p, true)}
    ${p.chapters.slice(0, 2).map(textBlock).join('')}
    ${caseVisual(p)}
    ${p.chapters.slice(2).map(textBlock).join('')}
    ${p.kind === 'clinic' ? caseVisual({ ...p, kind: 'care' }) : ''}
    <div class="detail-links">${link('../../blog/' + p.note.slug + '/', p.note.title)}${p.live ? link(p.live, 'Live prototype', external) : ''}${link('../', 'All Projects')}</div>
    <section class="related"><h2>More Projects</h2>${projectGrid('../../', others(p).slice(0, 2))}</section>
  </article>`;
}

export function notePage(p) {
  const { title, topic, teaser, sections } = p.note;
  return `<div class="wrap narrow detail"><div class="article-columns">
    <article class="reading">
      <h1>${title}</h1><p>${teaser}</p>
      <div class="byline"><span>${person.name}</span><span>${topic}</span></div>
      <div class="note-banner">${noteImage('../../', p, true)}</div>
      ${sections.map(textBlock).join('')}
      ${link('../', 'All Notes')}
    </article>
    <aside class="aside"><h2>Explore the project</h2><p>${p.subtitle}</p>${button('../../work/' + p.slug + '/', p.name)}</aside>
  </div>
  <section class="related"><h2>More Articles</h2><div class="notes-grid">${others(p)
    .slice(0, 3)
    .map((item) => noteCard('../../', item))
    .join('')}</div></section></div>`;
}
