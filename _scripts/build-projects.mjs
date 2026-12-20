// Run node _scripts/build-projects.mjs after editing data/projects.json or the shared navigation.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const file = path => new URL(path, root);
const projects = JSON.parse(readFileSync(file('data/projects.json'), 'utf8'));
const home = readFileSync(file('index.html'), 'utf8').replaceAll('\r\n', '\n');
const origin = 'https://fleuved.github.io/';
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const localize = ({fr, en}) => `data-en="${escape(en)}">${escape(fr)}`;
const arrow = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>`;
const chevron = `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>`;
const github = `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
            <path d="M9 18c-4.51 2-5-2-7-2"/>
        </svg>`;
const preview = p => p.images[p.previewIndex ?? 0];
const imageAttrs = ({src, alt}, prefix = '') =>
    `src="${prefix}${src}" alt="${escape(alt.fr)}" data-alt-en="${escape(alt.en)}"`;

function homeCard(p, index) {
    return `                    <div class="work-slot work-slot--${index}">
                        <a class="work-card" href="projets/${p.slug}/">
                            <div class="work-card-img-wrap">
                                <img ${imageAttrs(p.images[0])} class="work-card-img" loading="lazy" decoding="async">
                                <span class="work-card-hover-overlay">
                                    <span class="work-card-hover-text" ${localize(p.title)}</span>
                                </span>
                            </div>
                        </a>
                    </div>`;
}

function card(p, detail) {
    return `            <a class="project-card" href="${detail ? '../' : ''}${p.slug}/">
                <div class="project-cover tone-${p.slug}">
                    <img ${imageAttrs(preview(p), detail ? '../../' : '../')} loading="lazy" decoding="async">
                </div>
                <h${detail ? 3 : 2}><span ${localize(p.title)}</span>${arrow}</h${detail ? 3 : 2}>
                ${detail ? '' : `<p>${p.tech.join(' · ')}</p>`}
            </a>`;
}

function gallery(p) {
    return `        <div class="gallery-slot">
        <div class="project-gallery tone-${p.slug}">
            <div class="gallery-track" tabindex="0">
${p.images.map(image => `                <a href="../../${image.src}" target="_blank" rel="noopener">
                    <img ${imageAttrs(image, '../../')}>
                </a>`).join('\n')}
            </div>
            <div class="gallery-controls">
                <button type="button" class="gallery-prev" aria-label="Image précédente" data-label-en="Previous image">${chevron}</button>
${p.images.map((image,i) => `                <button type="button" class="gallery-thumb" aria-pressed="${i===0}"><img ${imageAttrs(image, '../../')}></button>`).join('\n')}
                <button type="button" class="gallery-next" aria-label="Image suivante" data-label-en="Next image">${chevron}</button>
            </div>
        </div>
        <dialog class="gallery-dialog" aria-label="Galerie d’images" data-label-en="Image gallery">
            <button type="button" class="gallery-close" aria-label="Fermer" data-label-en="Close" autofocus>
                <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>
            </button>
        </dialog>
        </div>`;
}

function detailPage(p) {
    return `    <a class="project-back" href="../">${arrow}<span data-i18n="work.allProjects">Tous les projets</span></a>
    <article class="project-detail">
        <div class="project-summary">
            <h1 ${localize(p.title)}</h1>
            <p class="project-description" ${localize(p.description)}</p>
            <h2 data-i18n="work.tech">Technologies</h2>
            <ul class="project-tech">${p.tech.map(t=>`<li>${t}</li>`).join('')}</ul>
            ${p.sourceUrl ? `<div><a class="project-source about-cv-btn about-cv-btn--primary" href="${escape(p.sourceUrl)}" target="_blank" rel="noopener noreferrer"><span data-i18n="work.source">Code source</span>${arrow}</a></div>` : ''}
        </div>
${gallery(p)}
    </article>
    <section class="project-related">
        <h2 data-en="Other projects">Autres projets</h2>
        <div class="project-grid">
${projects.filter(other => other !== p).map(other => card(other, true)).join('\n')}
        </div>
    </section>`;
}

function listPage() {
    return `    <a class="project-back" href="../">${arrow}<span data-i18n="menu.home">Accueil</span></a>
    <h1 class="project-heading"><span data-en="My projects">Mes projets</span></h1>
    <div class="project-grid">
${projects.map(p => card(p, false)).join('\n')}
    </div>
    <div class="project-more">
        <a class="work-index-link" href="https://github.com/FleuveD" target="_blank" rel="noopener noreferrer">
            ${github}
            <span data-en="See more projects">Voir plus de projets</span>
        </a>
    </div>`;
}

function generate(p) {
    const dir = p ? `projets/${p.slug}/` : 'projets/';
    const prefix = p ? '../../' : '../';
    const title = p?.title ?? {fr:'Mes projets', en:'My projects'};
    const description = p?.description.fr ?? 'Les projets de Flavien Devallan en développement web, programmation, algorithmique et bases de données à l’IUT de Lannion.';
    const shared = block => block.replaceAll('href="#', `href="${prefix}#`)
        .replace(`href="${prefix}#"`, `href="${prefix}"`)
        .replaceAll('href="projets/"', `href="${p ? '../' : './'}"`)
        .replaceAll('href="mentions-legales.html"', `href="${prefix}mentions-legales.html"`);
    const navigation = shared(home.match(/<nav class="navbar"[\s\S]*?(?=\s*<main>)/)[0]);
    const footer = shared(home.match(/<footer[\s\S]*?<\/footer>/)[0])
        .replace('aria-hidden="true"></div>', 'aria-hidden="true"><canvas class="footer-canvas" id="footer-canvas"></canvas></div>');
    const page = `<!DOCTYPE html>
<!-- Generated by _scripts/build-projects.mjs -->
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title data-en="Flavien Devallan | ${escape(title.en)}">Flavien Devallan | ${escape(title.fr)}</title>
    <meta name="description" content="${escape(description)}">
    <link rel="canonical" href="${origin}${dir}">
    <meta property="og:url" content="${origin}${dir}">
    <meta property="og:title" content="Flavien Devallan | ${escape(title.fr)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:image" content="${origin}${p ? preview(p).src : 'assets/photo_profil.png'}">${p ? `\n    <meta property="og:image:alt" content="${escape(preview(p).alt.fr)}">` : ''}
    <meta property="og:type" content="website">
    <link rel="icon" href="${prefix}assets/favicon/favicon.ico">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300..800&amp;display=swap" rel="stylesheet">
    <link rel="stylesheet" href="${prefix}css/style.css">
    <link rel="stylesheet" href="${prefix}css/projects.css">
</head>
<body class="projects-page">
    ${navigation}

<main class="project-content">
${p ? detailPage(p) : listPage()}
</main>

    ${footer}
    <script src="${prefix}js/main.js"></script>${p ? `\n    <script src="${prefix}js/gallery.js"></script>` : ''}
</body>
</html>
`;
    mkdirSync(file(dir), {recursive:true});
    writeFileSync(file(dir+'index.html'), page.replaceAll(/ +\n/g, '\n'));
    return origin + dir;
}

const scatterStart = '<div class="work-scatter" id="work-scatter">';
const start = home.indexOf(scatterStart);
const end = home.indexOf('\n            </div>\n        </section>', start);
if (start < 0 || end < 0) throw new Error('Missing work gallery in index.html');
const cards = projects.map(homeCard).join('\n');
const updated = home.slice(0,start) + scatterStart + '\n' + cards + '\n                </div>' + home.slice(end);
writeFileSync(file('index.html'), updated.replaceAll('\n', '\r\n'));

const urls = [origin, generate(), ...projects.map(generate), origin+'mentions-legales.html'];
writeFileSync(file('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`);

