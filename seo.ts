import type { Metadata } from "next";
import { portfolio } from "@content/portfolio";
import { SITE_URL } from "@/lib/config";

export function buildMetadata(): Metadata {
  const ogImageUrl = `${SITE_URL}${portfolio.seo.ogImage}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    alternates: {
      canonical: SITE_URL,
    },
    icons: {
      icon: [
        { url: "/images/favicon.svg", type: "image/svg+xml" },
        { url: "/images/favicon.ico", sizes: "any" },
      ],
    },
    openGraph: {
      type: "website",
      url: SITE_URL,
      title: portfolio.seo.title,
      description: portfolio.seo.description,
      siteName: portfolio.person.name,
      locale: "en_IN",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${portfolio.person.name} — Every move counts`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: portfolio.seo.title,
      description: portfolio.seo.description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.person.name,
    url: SITE_URL,
    jobTitle: portfolio.person.role,
    worksFor: {
      "@type": "Organization",
      name: portfolio.person.organization,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: portfolio.education.degree.institution,
    },
    sameAs: portfolio.contact.socials.map((s) => s.href),
  };
}
