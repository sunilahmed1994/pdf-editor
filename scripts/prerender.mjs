// "vite build" ke baad chalta hai: har page ki asli HTML (title, description, content, JSON-LD) banata hai,
// plus sitemap.xml aur robots.txt. Domain badalne ke liye SITE_URL environment variable set karen.
import fs from 'node:fs'
import path from 'node:path'
import { PAGES, HOME, INFO, HOME_SECTIONS, HOME_FAQ, SITE_NAME, pageMeta, jsonLd, infoJsonLd } from '../src/seo.js'

const SITE = (process.env.SITE_URL || 'https://youlovepdfedit.vercel.app').replace(/\/$/, '')
const dist = path.resolve('dist')
const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const nav = '<nav>' + [['/', SITE_NAME], ...PAGES.map(p => ['/' + p.slug, p.name])].map(([h, n]) => `<a href="${h}">${esc(n)}</a>`).join(' ') + '</nav>'
const footer = '<footer>' + INFO.map(p => `<a href="/${p.slug}">${esc(p.name)}</a>`).join(' ') + '</footer>'

// heading + paragraphs + bullets + links, same structure as the React <Sections> component
const sectionsHtml = items => items.map(s =>
  `<section><h2>${esc(s.h)}</h2>` +
  (s.p || []).map(t => `<p>${esc(t)}</p>`).join('') +
  (s.ul ? `<ul>${s.ul.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '') +
  (s.links ? `<ul>${s.links.map(([l, h]) => `<li><a href="${esc(h)}">${esc(l)}</a></li>`).join('')}</ul>` : '') +
  '</section>').join('')

function render(meta, url, body, ld) {
  return tpl
    .replace(/<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', [
      `<meta name="description" content="${esc(meta.description)}">`,
      `<link rel="canonical" href="${url}">`,
      '<meta property="og:type" content="website">',
      `<meta property="og:title" content="${esc(meta.title)}">`,
      `<meta property="og:description" content="${esc(meta.description)}">`,
      `<meta property="og:url" content="${url}">`,
      '<meta name="twitter:card" content="summary">',
      `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
      '</head>'
    ].join('\n'))
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

const write = (rel, html) => {
  const file = path.join(dist, rel)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
}

// Home
const homeBody = `${nav}<main><h1>${esc(HOME.h1)}</h1><p>${esc(HOME.intro)}</p><ul>` +
  PAGES.map(p => `<li><a href="/${p.slug}">${esc(p.name)}</a>: ${esc(pageMeta(p).description)}</li>`).join('') + '</ul>' +
  sectionsHtml(HOME_SECTIONS) +
  `<h2>Frequently asked questions</h2>${HOME_FAQ.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</main>${footer}`
write('index.html', render(HOME, SITE + '/', homeBody, jsonLd(null, SITE + '/')))

// Har tool page
for (const p of PAGES) {
  const m = pageMeta(p), url = `${SITE}/${p.slug}`
  const body = `${nav}<main><h1>${esc(m.h1)}</h1><p>${esc(m.intro)}</p>` +
    `<h2>How to use ${esc(p.name)}</h2><ol>${m.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` +
    `<h2>Frequently asked questions</h2>${m.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</main>${footer}`
  write(`${p.slug}/index.html`, render(m, url, body, jsonLd(p, url)))
}

// Info pages: About, Contact, Privacy, Terms
for (const p of INFO) {
  const url = `${SITE}/${p.slug}`
  write(`${p.slug}/index.html`, render(p, url, `${nav}<main><h1>${esc(p.h1)}</h1><p>${esc(p.intro)}</p>${sectionsHtml(p.sections)}</main>${footer}`, infoJsonLd(p, url)))
}

const allUrls = [
  `${SITE}/`,
  ...PAGES.map(p => `${SITE}/${p.slug}`),
  ...INFO.map(p => `${SITE}/${p.slug}`)
]
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  allUrls.map(u => `  <url><loc>${u}</loc></url>`).join('\n') + '\n</urlset>\n')
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`Prerendered ${PAGES.length + INFO.length + 1} pages for ${SITE}`)
