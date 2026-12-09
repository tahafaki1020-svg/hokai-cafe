import type { JournalArticle } from '../data/hokaiData';

export interface PageSeoConfig {
  title: string;
  description: string;
  type: 'website' | 'article';
  canonicalPath: string;
  image?: string;
  jsonLd: Record<string, unknown>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setJsonLd(data: Record<string, unknown>) {
  let script = document.getElementById('hokai-structured-data') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'hokai-structured-data';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyPageSeo(config: PageSeoConfig) {
  const origin = window.location.origin;
  const fullUrl = `${origin}${config.canonicalPath}`;

  document.title = config.title;
  setMetaTag('name', 'description', config.description);
  setMetaTag('property', 'og:type', config.type);
  setMetaTag('property', 'og:site_name', 'HOKAI');
  setMetaTag('property', 'og:title', config.title);
  setMetaTag('property', 'og:description', config.description);
  setMetaTag('property', 'og:url', fullUrl);
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', config.title);
  setMetaTag('name', 'twitter:description', config.description);

  if (config.image) {
    const fullImageUrl = config.image.startsWith('http')
      ? config.image
      : `${origin}${config.image}`;
    setMetaTag('property', 'og:image', fullImageUrl);
    setMetaTag('name', 'twitter:image', fullImageUrl);
  }

  setCanonicalLink(fullUrl);
  setJsonLd(config.jsonLd);
}

export function buildHomepageSeo(): PageSeoConfig {
  const origin = window.location.origin;
  const title = 'HOKAI | Luxury Specialty Coffee & Single Origin Coffee House';
  const description =
    'Discover HOKAI, a luxury specialty coffee house offering rare single origin coffee, small-batch roasting craftsmanship, and contemplative brewing rituals.';

  return {
    title,
    description,
    type: 'website',
    canonicalPath: '/',
    image: '/src/assets/images/hero_hokai_pour_1795581788652.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: 'HOKAI',
          url: origin,
          slogan: 'Beyond the Ordinary Brew.',
          description,
          address: {
            '@type': 'PostalAddress',
            streetAddress: '16th Road, Pali Hill, Bandra West',
            addressLocality: 'Mumbai',
            addressRegion: 'Maharashtra',
            postalCode: '400050',
            addressCountry: 'IN',
          },
        },
        {
          '@type': 'WebSite',
          name: 'HOKAI — Luxury Specialty Coffee',
          url: origin,
          description,
        },
      ],
    },
  };
}

export function buildArticleSeo(article: JournalArticle): PageSeoConfig {
  const origin = window.location.origin;
  const articleUrl = `${origin}${article.urlPath}`;
  const fullImageUrl = `${origin}${article.image}`;

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    type: 'article',
    canonicalPath: article.urlPath,
    image: article.image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: article.h1Title,
          description: article.metaDescription,
          image: fullImageUrl,
          datePublished: article.isoDate,
          dateModified: article.isoDate,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': articleUrl,
          },
          author: {
            '@type': 'Person',
            name: article.author,
          },
          publisher: {
            '@type': 'Organization',
            name: 'HOKAI',
          },
          keywords: [
            ...article.keywords.main,
            article.keywords.additional,
          ].join(', '),
        },
        {
          '@type': 'FAQPage',
          mainEntity: article.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${origin}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'HOKAI Journal',
              item: `${origin}/#journal`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: article.title,
              item: articleUrl,
            },
          ],
        },
      ],
    },
  };
}
