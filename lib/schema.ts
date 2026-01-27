// JSON-LD Schema.org structured data helpers
// For SEO and rich search results

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://REPLACE_AFTER_VERCEL.vercel.app";
const SITE_NAME = "Oraciones de agradecimiento";
const SITE_DESCRIPTION = "Oraciones originales para dar gracias a Dios por la vida, la familia y las bendiciones; para cultivar un corazón agradecido cada día, incluso en tiempos difíciles.";

export interface SchemaPage {
  slug: string;
  title: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  category: string;
}

/**
 * WebSite schema for the homepage
 * Helps search engines understand the site structure
 */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: BASE_URL,
    inLanguage: "es",
    publisher: getOrganizationSchema(),
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * Organization schema for the publisher
 * Establishes credibility and brand identity
 */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: BASE_URL,
    logo: `${BASE_URL}/favicon.ico`,
    sameAs: [
      "https://www.jesuscontigo.org/",
    ],
  };
}

/**
 * Article schema for prayer/spiritual content pages
 * Helps with rich snippets in search results
 */
export function getArticleSchema(page: SchemaPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.metaDescription,
    url: `${BASE_URL}/${page.slug}`,
    datePublished: page.publishedAt,
    dateModified: page.updatedAt,
    inLanguage: "es",
    author: getOrganizationSchema(),
    publisher: getOrganizationSchema(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/${page.slug}`,
    },
  };
}

/**
 * BreadcrumbList schema for navigation
 * Enhances search results with breadcrumb display
 */
export function getBreadcrumbSchema(page: SchemaPage) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: page.category.charAt(0).toUpperCase() + page.category.slice(1),
        item: `${BASE_URL}/?category=${page.category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: page.title,
        item: `${BASE_URL}/${page.slug}`,
      },
    ],
  };
}

/**
 * WebPage schema for legal and informational pages
 */
export function getWebPageSchema(page: SchemaPage) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.metaDescription,
    url: `${BASE_URL}/${page.slug}`,
    datePublished: page.publishedAt,
    dateModified: page.updatedAt,
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: BASE_URL,
    },
  };
}
