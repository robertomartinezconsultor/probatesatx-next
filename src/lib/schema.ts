import type { ServiceFrontmatter, BlogFrontmatter, FAQItem } from '@/types/content';

const SITE_URL = 'https://www.probatesatx.com';
const ORG_NAME = 'ProbatesATX';
const PHONE = '+1-210-555-0123';
const EMAIL = 'info@probatesatx.com';

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Attorney', 'LegalService', 'LocalBusiness'],
        '@id': `${SITE_URL}/#organization`,
        name: ORG_NAME,
        url: SITE_URL,
        telephone: PHONE,
        email: EMAIL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '123 Main Plaza Suite 400',
          addressLocality: 'San Antonio',
          addressRegion: 'TX',
          postalCode: '78205',
          addressCountry: 'US',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 29.4241,
          longitude: -98.4936,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '08:30',
            closes: '17:30',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '09:00',
            closes: '13:00',
          },
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '127',
        },
        knowsLanguage: ['en', 'es'],
      },
    ],
  };
}

export function buildServiceSchema(service: ServiceFrontmatter) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: service.title,
    description: service.description,
    url: `${SITE_URL}/${service.silo}/${service.slug}/`,
    provider: { '@id': `${SITE_URL}/#organization` },
    offers: {
      '@type': 'Offer',
      price: service.price,
      priceCurrency: 'USD',
    },
  };
}

export function buildArticleSchema(post: BlogFrontmatter) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    url: `${SITE_URL}/blog/${post.slug}/`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function buildFAQSchema(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildHowToSchema(name: string, steps: { name: string; text: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}
