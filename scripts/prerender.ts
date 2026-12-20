// Post-build SEO prerender for SPA routes.
// For every blog post and /blog index, creates a per-route index.html
// with route-specific <title>, meta description, canonical, OG, and JSON-LD,
// so crawlers see the right metadata without executing JS.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { blogPosts, SITE_URL } from '../src/blog'
import { projectsDetails } from '../src/projects'
import { content } from '../src/content'
import { getAllServices } from '../src/services-data'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DIST = join(ROOT, 'dist')
const TEMPLATE = readFileSync(join(DIST, 'index.html'), 'utf8')

function escAttr(s: string) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}
function escText(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

interface Replacements {
  title: string
  description: string
  canonical: string
  ogType: 'website' | 'article'
  keywords?: string
  jsonLd?: object | object[]
  robots?: string
  image?: string
}

function buildHtml(r: Replacements): string {
  let html = TEMPLATE

  // <title>
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escText(r.title)}</title>`)

  // <meta name="description">
  html = html.replace(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${escAttr(r.description)}" />`
  )

  // robots (override default if provided)
  if (r.robots) {
    html = html.replace(
      /<meta name="robots"[^>]*>/,
      `<meta name="robots" content="${escAttr(r.robots)}" />`
    )
  }

  // keywords
  if (r.keywords) {
    html = html.replace(
      /<meta name="keywords"[^>]*>/,
      `<meta name="keywords" content="${escAttr(r.keywords)}" />`
    )
  }

  // canonical
  html = html.replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${escAttr(r.canonical)}" />`
  )

  // og:url
  html = html.replace(
    /<meta property="og:url"[^>]*>/,
    `<meta property="og:url" content="${escAttr(r.canonical)}" />`
  )
  // og:type
  html = html.replace(
    /<meta property="og:type"[^>]*>/,
    `<meta property="og:type" content="${r.ogType}" />`
  )
  // og:title / og:description
  html = html.replace(
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${escAttr(r.title)}" />`
  )
  html = html.replace(
    /<meta property="og:description"[^>]*>/,
    `<meta property="og:description" content="${escAttr(r.description)}" />`
  )
  // twitter
  html = html.replace(
    /<meta name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${escAttr(r.title)}" />`
  )
  html = html.replace(
    /<meta name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${escAttr(r.description)}" />`
  )

  if (r.image) {
    const url = escAttr(r.image)
    html = html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*"/g,
      (_, prefix) => prefix + url + '"')
    html = html.replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*"/g,
      (_, prefix) => prefix + escAttr(r.title) + '"')
  }

  // Append JSON-LD as additional <script> in <head>, just before </head>
  if (r.jsonLd) {
    const json = JSON.stringify(r.jsonLd)
    html = html.replace(
      '</head>',
      `<script id="page-jsonld" type="application/ld+json">${json}</script>\n  </head>`
    )
  }

  return html
}

function writeRoute(routePath: string, html: string) {
  // routePath like "blog" or "blog/slug" (no leading slash)
  const dir = join(DIST, routePath)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html, 'utf8')
}

let count = 0

// ── Home (/) ──────────────────────────────────
// Главный FAQ остаётся только на главной, чтобы избежать дублей FAQPage
// в prerendered HTML других страниц (Google ругается на 18 страниц с дубликатом поля).
{
  const homeFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Сколько времени занимает разработка сайта?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Зависит от задачи. Лендинг делаю за 1-2 недели. Полноценное приложение от месяца и больше. В начале всегда говорю реальные сроки, не занижаю.',
        },
      },
      {
        '@type': 'Question',
        name: 'Работаете с дизайном или только с кодом?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Могу взять готовый дизайн из Figma или придумать сам. Понимаю как должно выглядеть, так что просто вёрстки не будет.',
        },
      },
      {
        '@type': 'Question',
        name: 'Как вы берёте оплату?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Обычно 50% в начале, 50% по итогу. Для длинных проектов помесячно. Работаю официально, договор оформляю.',
        },
      },
      {
        '@type': 'Question',
        name: 'Как вы общаетесь в процессе работы?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Через Telegram или почту. Раз в несколько дней пишу что сделано, показываю промежуточный результат. Не пропадаю.',
        },
      },
      {
        '@type': 'Question',
        name: 'Что происходит после сдачи проекта?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'После сдачи есть период поддержки. Если что-то всплывёт, пофикшу. Могу помочь с хостингом и документацией.',
        },
      },
    ],
  }
  // Не пересоздаём весь head, просто добавляем JSON-LD в существующий dist/index.html.
  const homeHtmlPath = join(DIST, 'index.html')
  let homeHtml = readFileSync(homeHtmlPath, 'utf8')
  const scriptTag = `<script id="page-jsonld" type="application/ld+json">${JSON.stringify(homeFaq)}</script>\n  </head>`
  homeHtml = homeHtml.replace('</head>', scriptTag)
  writeFileSync(homeHtmlPath, homeHtml, 'utf8')
  count++
}

// ── /blog index ──────────────────────────────
{
  const posts = blogPosts.ru
  const title = 'Блог о разработке сайтов и ботов | Дмитрий Ботян'
  const description =
    'Статьи о ценах, технологиях и продвижении сайтов в 2026 году. Опыт из реальных проектов: лендинги, магазины, Telegram-боты, интеграции, SEO и Core Web Vitals.'
  const canonical = `${SITE_URL}/blog`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Блог о разработке сайтов и ботов',
    url: canonical,
    inLanguage: 'ru-RU',
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      url: `${SITE_URL}/blog/${p.slug}`,
      author: { '@type': 'Person', name: 'Дмитрий Ботян' },
    })),
  }
  writeRoute(
    'blog',
    buildHtml({
      title,
      description,
      canonical,
      ogType: 'website',
      keywords:
        'блог о разработке, статьи про сайты, цены на сайты, веб-разработка статьи',
      jsonLd,
    })
  )
  count++
}

// ── /blog/<slug> ─────────────────────────────
for (const post of blogPosts.ru) {
  const canonical = `${SITE_URL}/blog/${post.slug}`
  const title = `${post.metaTitle} | Дмитрий Ботян`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: 'ru-RU',
      author: { '@type': 'Person', name: 'Дмитрий Ботян', url: SITE_URL },
      publisher: { '@type': 'Person', name: 'Дмитрий Ботян', url: SITE_URL },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
      keywords: post.keywords,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Блог', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
  writeRoute(
    `blog/${post.slug}`,
    buildHtml({
      title,
      description: post.description,
      canonical,
      ogType: 'article',
      keywords: post.keywords,
      jsonLd,
    })
  )
  count++
}

// ── /projects/<slug> ─────────────────────────────
const projectItems = content.ru.projects.items as Array<{
  slug: string
  title: string
}>

for (const item of projectItems) {
  const detail = projectsDetails.ru[item.slug]
  if (!detail) continue
  const canonical = `${SITE_URL}/projects/${detail.slug}`
  const image = detail.shareImage && new URL(detail.shareImage, SITE_URL).href
  const title = `${detail.metaTitle} | Дмитрий Ботян`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: detail.h1,
      headline: detail.h1,
      description: detail.metaDescription,
      url: canonical,
      image,
      inLanguage: 'ru-RU',
      author: [
        { '@type': 'Person', name: 'Дмитрий Ботян', url: SITE_URL },
        ...(detail.coAuthors?.map((co) => ({
          '@type': 'Person' as const,
          name: co.name,
          ...(co.url ? { url: co.url } : {}),
        })) ?? []),
      ],
      creator: { '@type': 'Person', name: 'Дмитрий Ботян', url: SITE_URL },
      keywords: detail.keywords,
      about: detail.industry,
      dateCreated: detail.year,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Проекты', item: `${SITE_URL}/#projects` },
        { '@type': 'ListItem', position: 3, name: detail.h1, item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: detail.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
  writeRoute(
    `projects/${detail.slug}`,
    buildHtml({
      title,
      description: detail.metaDescription,
      canonical,
      image,
      ogType: 'article',
      keywords: detail.keywords,
      jsonLd,
    })
  )
  count++
}

// ── /services/<slug> ─────────────────────────────
for (const svc of getAllServices()) {
  const canonical = `${SITE_URL}/services/${svc.slug}`
  const title = `${svc.metaTitle} | Дмитрий Ботян`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': canonical,
      name: svc.h1,
      description: svc.metaDescription,
      url: canonical,
      provider: { '@type': 'Person', name: 'Дмитрий Ботян', url: SITE_URL },
      areaServed: { '@type': 'Country', name: 'Россия' },
      serviceType: svc.h1,
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'RUB',
        lowPrice: svc.tiers[0].priceFrom * 1000,
        highPrice: svc.tiers[svc.tiers.length - 1].priceTo * 1000,
        offerCount: svc.tiers.length,
        offers: svc.tiers.map((tier) => ({
          '@type': 'Offer',
          name: tier.name,
          description: tier.description,
          priceCurrency: 'RUB',
          price: tier.priceFrom * 1000,
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: tier.priceFrom * 1000,
            maxPrice: tier.priceTo * 1000,
            priceCurrency: 'RUB',
          },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Услуги', item: SITE_URL + '/#services' },
        { '@type': 'ListItem', position: 3, name: svc.h1, item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: svc.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
  writeRoute(
    `services/${svc.slug}`,
    buildHtml({
      title,
      description: svc.metaDescription,
      canonical,
      ogType: 'website',
      keywords: svc.keywords,
      jsonLd,
    })
  )
  count++
}

// ── /contacts ────────────────────────────────────
{
  const canonical = `${SITE_URL}/contacts`
  const title = 'Контакты: разработчик сайтов и Telegram-ботов в Санкт-Петербурге | Дмитрий Ботян'
  const description =
    'Дмитрий Ботян, веб-разработчик из Санкт-Петербурга. Разработка сайтов, интернет-магазинов и Telegram-ботов по всей России. Email, Telegram, договор, гарантия.'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': canonical,
      url: canonical,
      name: 'Контакты разработчика',
      inLanguage: 'ru-RU',
      about: {
        '@type': 'Person',
        name: 'Дмитрий Ботян',
        jobTitle: 'Веб-разработчик',
        url: SITE_URL,
        email: 'dbotyangroup@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Санкт-Петербург',
          addressRegion: 'Санкт-Петербург',
          addressCountry: 'RU',
        },
        areaServed: [
          { '@type': 'Country', name: 'Россия' },
          { '@type': 'City', name: 'Санкт-Петербург' },
          { '@type': 'City', name: 'Москва' },
        ],
        sameAs: ['https://t.me/unemployment_78'],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'клиентская поддержка',
            email: 'dbotyangroup@gmail.com',
            areaServed: 'RU',
            availableLanguage: ['Russian', 'English'],
          },
        ],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Контакты', item: canonical },
      ],
    },
  ]
  writeRoute(
    'contacts',
    buildHtml({
      title,
      description,
      canonical,
      ogType: 'website',
      keywords:
        'разработчик сайтов санкт-петербург, веб-разработчик спб, разработка сайтов спб, заказать сайт санкт-петербург, программист санкт-петербург, telegram бот разработка спб, контакты разработчика',
      jsonLd,
    })
  )
  count++
}

// ── 404 page (real status returned by nginx via try_files chain) ──
if (!existsSync(join(DIST, '404.html'))) {
  writeFileSync(
    join(DIST, '404.html'),
    buildHtml({
      title: 'Страница не найдена - Дмитрий Ботян',
      description: 'Запрашиваемая страница не существует.',
      canonical: `${SITE_URL}/404`,
      ogType: 'website',
      robots: 'noindex, follow',
    }),
    'utf8'
  )
  count++
}

console.log(`✓ prerendered ${count} routes`)
