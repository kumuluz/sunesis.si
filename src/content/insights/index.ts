import { thumbnails } from '../../components/thumbnails'
import type { StaticImageData } from 'next/image'
import { buildPath, type LanguageCode } from '../../lib/router'
import type { InsightsContent, InsightPost } from '../../views/insights/types'
import { insightPosts } from './posts.generated'

export { insightPosts }

export const INSIGHT_SLUGS = insightPosts.map((post) => post.slug)

const postsBySlug = new Map(insightPosts.map((post) => [post.slug, post]))

export type InsightThumbnail = StaticImageData & {
  contain?: boolean
  avif?: string
}

const customThumbnails: Record<string, InsightThumbnail> = {
  'si-geos-glavna-nagrada-godigital-2026': {
    src: '/images/insights/si-geos-glavna-nagrada-godigital-2026/GoDigital2026.jpg',
    avif: '/images/insights/si-geos-glavna-nagrada-godigital-2026/GoDigital2026.avif',
    width: 1200,
    height: 678,
  },
  'autonomous-agenticai-organisation': {
    src: '/images/insights/autonomous-agenticai-organisation/digital-worker.svg',
    width: 480,
    height: 300,
  },
  'beyond-chatbots-multi-agent-architecture': {
    src: '/images/insights/beyond-chatbots-multi-agent-architecture/agent-team.svg',
    width: 480,
    height: 300,
  },
  'insurance-digitalisation-with-kumuluzapi': {
    src: '/images/insights/insurance-digitalisation-with-kumuluzapi/mobile-claim.svg',
    width: 480,
    height: 300,
  },
  'integrating-energy-devices-with-ems-using-kumuluzapi': {
    src: '/images/insights/integrating-energy-devices-with-ems-using-kumuluzapi/energy-gateway.svg',
    width: 480,
    height: 300,
  },
  'crowdsensing-in-marketing': {
    src: '/images/insights/crowdsensing-in-marketing/retail-heatmap.svg',
    width: 480,
    height: 300,
  },
  'kumuluz-tech-sovereignty-catalogue': {
    src: '/images/insights/kumuluz-tech-sovereignty-catalogue/announcement.png',
    width: 472,
    height: 532,
    contain: true,
  },
  'duet-odeon-open-call': {
    src: '/images/insights/duet-odeon-open-call/duet-dataspace-interoperability.png',
    width: 1191,
    height: 631,
    contain: true,
  },
  'citadel-mirage-moving-target-defense': {
    src: '/images/insights/citadel-mirage-moving-target-defense/mirage.webp',
    width: 1408,
    height: 768,
    contain: true,
  },
  'rikoai-agentic-system-for-complex-technology-projects': {
    src: '/images/insights/rikoai-agentni-sistem-za-kompleksne-tehnoloske-projekte/rikoai-ui-leta-2026.jpg',
    width: 4032,
    height: 3024,
  },
  'si-geos-ai-sodelavec-za-uradne-podatke': {
    src: '/images/insights/si-geos-ai-sodelavec-za-uradne-podatke/si-geos-analiza-poplav.png',
    width: 673,
    height: 1085,
  },
  'shared-ai-agent-platform': {
    src: '/assets/images/anatomijaAgenta.png',
    width: 2088,
    height: 826,
    contain: true,
  },
  'kumuluz-api-mcp-server': {
    src: '/assets/images/posts-kumuluz-api-mcp/claude-initial.png',
    width: 1147,
    height: 560,
    contain: true,
  },
  'forecasting-ev-energy-consumption-with-kumuluzcrowdsensing': {
    src: '/assets/images/EVCrowdsensingAPP.png',
    width: 1400,
    height: 870,
    contain: true,
  },
}

const INSIGHT_CATEGORY_ORDER = [
  'AgenticAI',
  'Kumuluz',
  'API & Integration',
  'Cloud-native & DevOps',
  'Open Source',
  'Research & Innovation',
  'Company',
]

export function insightBySlug(slug: string): InsightPost | undefined {
  return postsBySlug.get(slug)
}

export function insightArticleHref(
  language: LanguageCode,
  slug: string,
): string {
  return buildPath(language, { name: 'insights', slug })
}

export function insightCategories(
  posts: InsightPost[] = insightPosts,
): string[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const category of post.categories) {
      counts.set(category, (counts.get(category) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .sort((a, b) => {
      const orderA = INSIGHT_CATEGORY_ORDER.indexOf(a[0])
      const orderB = INSIGHT_CATEGORY_ORDER.indexOf(b[0])
      if (orderA !== -1 || orderB !== -1) {
        return (
          (orderA === -1 ? Number.MAX_SAFE_INTEGER : orderA) -
          (orderB === -1 ? Number.MAX_SAFE_INTEGER : orderB)
        )
      }
      return b[1] - a[1] || a[0].localeCompare(b[0])
    })
    .map(([category]) => category)
}

export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function thumbnailForSlug(slug: string): InsightThumbnail {
  const customThumbnail = customThumbnails[slug]
  if (customThumbnail) return customThumbnail

  const post = postsBySlug.get(slug)
  if (!post) return thumbnails[0]
  for (const translation of Object.values(post.translations ?? {})) {
    const sharedThumbnail = customThumbnails[translation]
    if (sharedThumbnail) return sharedThumbnail
  }
  return thumbnails[post.thumbnail % thumbnails.length] ?? thumbnails[0]
}

const MONTHS: Record<LanguageCode, string[]> = {
  en: [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ],
  sl: [
    'jan.',
    'feb.',
    'mar.',
    'apr.',
    'maj',
    'jun.',
    'jul.',
    'avg.',
    'sep.',
    'okt.',
    'nov.',
    'dec.',
  ],
}

export function formatInsightDate(iso: string, language: LanguageCode): string {
  const [year, month, day] = iso.split('-')
  const monthLabel = MONTHS[language][Number(month) - 1] ?? month
  const dayLabel = String(Number(day))
  return language === 'sl'
    ? `${dayLabel}. ${monthLabel} ${year}`
    : `${dayLabel} ${monthLabel} ${year}`
}

export const insightsContent: InsightsContent = {
  en: {
    seo: {
      title: 'Insights — Sunesis',
      description:
        'Articles, releases and updates from Sunesis on AgenticAI, APIs, cloud-native architectures, DevOps, Kumuluz and enterprise software engineering.',
    },
    title: 'Insights',
    tagline:
      'Practical perspectives on AgenticAI, digital platforms, APIs, cloud-native engineering, DevOps, Kumuluz, open source and research-driven innovation.',
    viewAll: 'View all',
    readPost: 'Read post',
    articlesCount: (count) =>
      `${count} ${count === 1 ? 'article' : 'articles'}`,
    empty: 'No articles in this topic yet.',
    newsletter: {
      heading: 'Subscribe to our newsletter',
      placeholder: 'Enter your email',
      submit: 'Subscribe',
      submitting: 'Subscribing…',
      success: 'Thanks — you are subscribed.',
      error: 'Something went wrong. Please try again.',
      invalidEmail: 'Please enter a valid email address.',
    },
    pagination: {
      previous: 'Previous',
      next: 'Next',
      goToPage: (page) => `Go to page ${page}`,
      current: (page, total) => `Page ${page} of ${total}`,
    },
    article: {
      backToInsights: 'Back to Insights',
      minRead: (minutes) => `${minutes} min read`,
      viewOriginal: 'View the original article',
      empty: 'This article has no content.',
    },
    categoryLabels: {
      AgenticAI: 'AgenticAI',
      Kumuluz: 'Kumuluz',
      'API & Integration': 'API & Integration',
      'Cloud-native & DevOps': 'Cloud-native & DevOps',
      'Open Source': 'Open Source',
      'Research & Innovation': 'Research & Innovation',
      Company: 'Company',
    },
  },
  sl: {
    seo: {
      title: 'Vsebine — Sunesis',
      description:
        'Članki, izdaje in novice podjetja Sunesis o AgenticAI, API-jih, cloud-native arhitekturah, DevOpsu, Kumuluz in razvoju poslovne programske opreme.',
    },
    title: 'Vsebine',
    tagline:
      'Praktični vpogledi v AgenticAI, digitalne platforme, API-je, cloud-native engineering, DevOps, Kumuluz, open source in raziskovalno podprto inoviranje.',
    viewAll: 'Vse',
    readPost: 'Preberi',
    articlesCount: (count) => {
      const mod100 = count % 100
      const mod10 = count % 10
      let word = 'člankov'
      if (mod100 < 10 || mod100 > 20) {
        if (mod10 === 1) word = 'članek'
        else if (mod10 === 2) word = 'članka'
        else if (mod10 === 3 || mod10 === 4) word = 'članki'
      }
      return `${count} ${word}`
    },
    empty: 'V tej temi še ni člankov.',
    newsletter: {
      heading: 'Naročite se na e-novice',
      placeholder: 'Vnesite svoj e-naslov',
      submit: 'Naroči se',
      submitting: 'Naročanje…',
      success: 'Hvala — naročeni ste.',
      error: 'Prišlo je do napake. Poskusite znova.',
      invalidEmail: 'Vnesite veljaven e-naslov.',
    },
    pagination: {
      previous: 'Prejšnja',
      next: 'Naslednja',
      goToPage: (page) => `Pojdi na stran ${page}`,
      current: (page, total) => `Stran ${page} od ${total}`,
    },
    article: {
      backToInsights: 'Nazaj na Vsebine',
      minRead: (minutes) => `${minutes} min branja`,
      viewOriginal: 'Ogled izvirnega članka',
      empty: 'Ta članek nima vsebine.',
    },
    categoryLabels: {
      AgenticAI: 'AgenticAI',
      Kumuluz: 'Kumuluz',
      'API & Integration': 'API-ji in integracije',
      'Cloud-native & DevOps': 'Cloud-native in DevOps',
      'Open Source': 'Open source',
      'Research & Innovation': 'Raziskave in inovacije',
      Company: 'Podjetje',
    },
  },
}
