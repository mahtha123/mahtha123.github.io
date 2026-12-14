import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  server: { middlewareMode: true, watch: null, ws: false },
  appType: 'custom',
})
after(() => vite.close())

test('career highlights associate a section heading with the supplied content', async () => {
  const { CareerHighlights } = await vite.ssrLoadModule('/src/components/CareerHighlights.tsx')
  const html = renderToStaticMarkup(createElement(CareerHighlights, {
    items: [{ value: '2 Years', label: 'Enterprise experience' }],
  }))

  assert.match(html, /aria-labelledby="career-highlights-title"/)
  assert.match(html, /<h2 id="career-highlights-title" class="sr-only">Career Highlights<\/h2>/)
  assert.match(html, /<li><p class="stat-value">2 Years<\/p><p>Enterprise experience<\/p><\/li>/)
})

test('project cards render evidence and omit missing media and demos', async () => {
  const { ProjectCard } = await vite.ssrLoadModule('/src/components/ProjectCard.tsx')
  const { projects } = await vite.ssrLoadModule('/src/content/portfolio.ts')
  const [tracker, portfolio] = projects
  const trackerHtml = renderToStaticMarkup(createElement(ProjectCard, { project: tracker }))
  assert.match(trackerHtml, /Architecture/)
  assert.match(trackerHtml, /Engineering decisions/)
  assert.match(trackerHtml, /<details[^>]*><summary>Case Study/)
  assert.match(trackerHtml, /Example terminal session/)
  assert.match(trackerHtml, /2026-12 \| \$12\.50/)
  assert.ok(trackerHtml.includes(`href="${tracker.repository}"`))
  assert.doesNotMatch(trackerHtml, /<img|Live demo/)

  const portfolioHtml = renderToStaticMarkup(createElement(ProjectCard, {
    project: {
      ...portfolio,
      preview: { kind: 'screenshot', src: '/sample.webp', alt: 'Project interface', width: 640, height: 360 },
    },
  }))
  assert.match(portfolioHtml, /<img[^>]+alt="Project interface"[^>]+loading="lazy"/)
  assert.ok(portfolioHtml.includes(`href="${portfolio.demo}"`))
  assert.match(portfolioHtml, /Live demo/)
})

test('the hero links to a resume and projects, and professional sections follow the requested order', async () => {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
  const html = renderToStaticMarkup(createElement(App))
  assert.match(html, /href="#projects">Explore My Work<\/a>/)
  assert.match(html, /href="[^"]+\.pdf" download=""/)
  assert.match(html, /aria-expanded="false" aria-controls="site-navigation"/)
  const order = ['about', 'experience', 'projects', 'skills', 'education', 'beyond-coding', 'contact']
  const indices = order.map((id) => html.indexOf(`id="${id}"`))
  assert.ok(indices.every((index, position) => index > (indices[position - 1] ?? -1)))
})
