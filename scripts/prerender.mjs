import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const serverEntry = path.join(distDir, 'server', 'entry-server.js')
const SITE_URL = 'https://brightifysolar.com'

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
}

function writeHtml(filePath, html) {
  ensureDir(filePath)
  fs.writeFileSync(filePath, html)
}

function stripExistingSeo(html) {
  return html
    .replace(/<title>[^<]*<\/title>/g, '')
    .replace(/<meta\s+name="description"[^>]*>/g, '')
    .replace(/<meta\s+name="robots"[^>]*>/g, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>/g, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/g, '')
    .replace(/<link\s+rel="canonical"[^>]*>/g, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
}

function injectRoot(html, appHtml) {
  if (html.includes('<div id="root"></div>')) {
    return html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
  }
  return html.replace(/<div id="root">[\s\S]*?<\/div>\s*(<noscript>|<script type="module")/, (_m, tail) => `<div id="root">${appHtml}</div>\n    ${tail}`)
}

function applySeo(template, seoTags, appHtml) {
  let html = stripExistingSeo(template)
  html = html.replace(/\n{3,}/g, '\n\n')
  html = html.replace('</head>', () => `    ${seoTags}\n  </head>`)
  html = injectRoot(html, appHtml)
  return html
}

function routeOutputs(route) {
  if (route === '/') {
    return [path.join(distDir, 'index.html')]
  }
  const clean = route.replace(/^\//, '')
  return [
    path.join(distDir, `${clean}.html`),
    path.join(distDir, clean, 'index.html'),
  ]
}

function sitemapXml(paths, lastmodFor) {
  const urls = paths
    .map((route) => {
      const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
      const lastmod = lastmodFor(route)
      return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

const { render, getPrerenderPaths, getSeoForPath, getSitemapLastmod, getSitemapPaths, renderSeoTags } = await import(
  pathToFileURL(serverEntry).href
)

const templatePath = path.join(distDir, 'index.html')
const template = fs.readFileSync(templatePath, 'utf-8')
fs.writeFileSync(path.join(distDir, '_spa.html'), template)

const routes = getPrerenderPaths()
for (const route of routes) {
  const seo = getSeoForPath(route)
  const appHtml = render(route)
  const html = applySeo(template, renderSeoTags(seo), appHtml)
  for (const out of routeOutputs(route)) {
    writeHtml(out, html)
  }
  console.log(`  ✓ ${route}`)
}

const notFoundHtml = applySeo(template, renderSeoTags(getSeoForPath('/this-page-does-not-exist')), render('/this-page-does-not-exist'))
writeHtml(path.join(distDir, '404.html'), notFoundHtml)

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml(getSitemapPaths(), getSitemapLastmod))
fs.copyFileSync(path.join(root, 'public', 'robots.txt'), path.join(distDir, 'robots.txt'))
fs.copyFileSync(path.join(root, 'public', 'llms.txt'), path.join(distDir, 'llms.txt'))

try {
  fs.rmSync(path.join(distDir, 'server'), { recursive: true, force: true })
} catch {
  /* keep going if cleanup fails */
}

console.log(`\nPrerendered ${routes.length} routes, 404.html, and sitemap.xml.`)
