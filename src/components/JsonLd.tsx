import { FAQ_ITEMS, PROVINCES, type WilayahItem } from "@/lib/kalimantan-data";
import { siteConfig } from "@/lib/site-config";

interface JsonLdProps {
  wilayah?: WilayahItem;
  includeFaq?: boolean;
}

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ wilayah, includeFaq = false }: JsonLdProps) {
  const areaServed = wilayah
    ? [
        {
          "@type": "AdministrativeArea",
          name: wilayah.name,
        },
        ...wilayah.cities.map((city) => ({
          "@type": "City",
          name: city,
        })),
      ]
    : [
        { "@type": "Place", name: "Pulau Kalimantan, Indonesia" },
        ...PROVINCES.map((p) => ({
          "@type": "AdministrativeArea",
          name: p.provinceName,
        })),
      ];

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: wilayah
      ? `${siteConfig.name} – ${wilayah.name}`
      : siteConfig.name,
    description: wilayah ? wilayah.seoDescription : siteConfig.description,
    url: wilayah
      ? `${siteConfig.siteUrl}/wilayah/${wilayah.slug}`
      : siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}${siteConfig.ogImage}`,
    telephone: `+${siteConfig.whatsappNumber}`,
    email: siteConfig.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Jenderal Sudirman No. 88",
      addressLocality: wilayah?.type === "city" ? wilayah.name : "Balikpapan",
      addressRegion: wilayah ? wilayah.provinceName : "Kalimantan Timur",
      addressCountry: "ID",
    },
    areaServed,
    serviceType: [
      "Jasa Pembuatan LED Videotron Outdoor",
      "Jasa Pembuatan LED Videotron Indoor",
      "Pemasangan Videotron Event & Stage",
      "Digital Totem & Videotron Custom 3D",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: `+${siteConfig.whatsappNumber}`,
      availableLanguage: ["Indonesian"],
    },
  };

  const faqSchema = includeFaq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  const breadcrumbSchema = wilayah
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: siteConfig.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Wilayah Kalimantan",
            item: `${siteConfig.siteUrl}/#wilayah`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: wilayah.name,
            item: `${siteConfig.siteUrl}/wilayah/${wilayah.slug}`,
          },
        ],
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(businessSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
        />
      )}
    </>
  );
}
