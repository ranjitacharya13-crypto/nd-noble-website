import { HOME_SEO, ORGANIZATION, insights, programmes } from '../data/content.js';

const ORG_ID = `${ORGANIZATION.url}#organization`;
const WEBSITE_ID = `${ORGANIZATION.url}#website`;
const normalizeBrand = (value) =>
  String(value)
    .replace(/ND[—-]NOBLE/g, ORGANIZATION.name)
    .replace(/NDâ€”NOBLE/g, ORGANIZATION.name);

const sharedMeta = (meta) => ({
  ...meta,
  title: normalizeBrand(meta.title),
  description: normalizeBrand(meta.description),
  imageAlt: normalizeBrand(meta.imageAlt),
  siteName: ORGANIZATION.name,
  robots: 'index, follow, max-image-preview:large',
  twitterCard: 'summary_large_image',
});

function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: ORGANIZATION.name,
    alternateName: ORGANIZATION.alternateNames,
    url: ORGANIZATION.url,
    description: ORGANIZATION.description,
    slogan: 'Excellence Begins With the Right Direction.',
    logo: {
      '@type': 'ImageObject',
      '@id': `${ORGANIZATION.url}#logo`,
      url: `${ORGANIZATION.url}favicon.svg`,
      contentUrl: `${ORGANIZATION.url}favicon.svg`,
    },
    email: ORGANIZATION.email,
    telephone: ORGANIZATION.telephone,
    address: {
      '@type': 'PostalAddress',
      ...ORGANIZATION.address,
    },
    sameAs: [ORGANIZATION.social.instagram, ORGANIZATION.social.youtube],
    founder: {
      '@type': 'Person',
      '@id': `${ORGANIZATION.url}#founder`,
      name: ORGANIZATION.founder.name,
      sameAs: [ORGANIZATION.founder.linkedIn],
    },
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: ORGANIZATION.url,
    name: ORGANIZATION.name,
    description: `Official website of ${ORGANIZATION.name}.`,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

function webpageNode({ url, name, description }) {
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

function breadcrumbNode(items, pageUrl) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.item ? { item: item.item } : {}),
    })),
  };
}

export function getPageMeta(route) {
  if (route.type === 'home') return sharedMeta({ ...HOME_SEO, ogType: 'website' });

  if (route.type === 'programme') {
    const p = programmes.find((item) => item.slug === route.data.slug);
    const url = `${ORGANIZATION.url}programmes/${p.slug}/`;
    return sharedMeta({
      title: p.metaTitle,
      description: p.metaDescription,
      url,
      image: `${ORGANIZATION.url}${p.image.src.replace(/^\//, '')}`,
      imageAlt: p.image.alt,
      imageWidth: p.image.size.width,
      imageHeight: p.image.size.height,
      ogType: 'website',
    });
  }

  const article = insights.find((item) => item.slug === route.data.slug);
  const url = `${ORGANIZATION.url}insights/${article.slug}/`;
  return sharedMeta({
    title: `${article.title} | ND Noble Insights`,
    description: article.excerpt,
    url,
    image: `${ORGANIZATION.url}${article.image.replace(/^\//, '')}`,
    imageAlt: article.imageAlt,
    imageWidth: article.imageSize.width,
    imageHeight: article.imageSize.height,
    ogType: 'article',
  });
}

export function getPageJsonLd(route) {
  const meta = getPageMeta(route);

  if (route.type === 'home') {
    return {
      '@context': 'https://schema.org',
      '@graph': [organizationNode(), websiteNode(), webpageNode(meta)],
    };
  }

  if (route.type === 'programme') {
    const p = route.data;
    const serviceId = `${meta.url}#service`;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        organizationNode(),
        websiteNode(),
        webpageNode(meta),
        breadcrumbNode(
          [
            { name: 'Home', item: ORGANIZATION.url },
            { name: 'Programmes', item: `${ORGANIZATION.url}#expertise` },
            { name: p.title },
          ],
          meta.url,
        ),
        {
          '@type': 'Service',
          '@id': serviceId,
          name: p.title,
          description: normalizeBrand(p.short),
          serviceType: p.title,
          provider: { '@id': ORG_ID },
          url: meta.url,
          isPartOf: { '@id': `${meta.url}#webpage` },
        },
        {
          '@type': 'FAQPage',
          '@id': `${meta.url}#faq`,
          mainEntity: p.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
          isPartOf: { '@id': `${meta.url}#webpage` },
        },
      ],
    };
  }

  const article = route.data;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      websiteNode(),
      webpageNode(meta),
      breadcrumbNode(
        [
          { name: 'Home', item: ORGANIZATION.url },
          { name: 'Insights', item: `${ORGANIZATION.url}#insights` },
          { name: article.title },
        ],
        meta.url,
      ),
      {
        '@type': 'Article',
        '@id': `${meta.url}#article`,
        headline: article.title,
        description: article.excerpt,
        image: meta.image,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': `${meta.url}#webpage` },
        isPartOf: { '@id': WEBSITE_ID },
        inLanguage: 'en',
        articleSection: article.category,
        about: { '@type': 'Thing', name: article.category },
      },
    ],
  };
}

export function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
