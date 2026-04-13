interface SchemaMarkupProps {
  type: "organization" | "legalService" | "article" | "faq" | "breadcrumb" | "howto";
  data: Record<string, any>;
}

function buildSchema(type: string, data: Record<string, any>): object {
  switch (type) {
    case "organization":
      return {
        "@context": "https://schema.org",
        "@type": ["Attorney", "LegalService", "LocalBusiness"],
        name: data.name || "ProbatesATX",
        url: data.url || "https://probatesatx.com",
        logo: data.logo,
        image: data.image,
        description: data.description,
        telephone: data.telephone,
        email: data.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: data.streetAddress,
          addressLocality: data.city || "San Antonio",
          addressRegion: data.state || "TX",
          postalCode: data.postalCode,
          addressCountry: "US",
        },
        geo: data.lat && data.lng
          ? { "@type": "GeoCoordinates", latitude: data.lat, longitude: data.lng }
          : undefined,
        openingHoursSpecification: data.hours,
        aggregateRating: data.rating
          ? {
              "@type": "AggregateRating",
              ratingValue: data.rating.value,
              reviewCount: data.rating.count,
            }
          : undefined,
        sameAs: data.sameAs,
      };

    case "legalService":
      return {
        "@context": "https://schema.org",
        "@type": "LegalService",
        name: data.name,
        description: data.description,
        provider: {
          "@type": "Attorney",
          name: data.providerName || "ProbatesATX",
          url: data.providerUrl || "https://probatesatx.com",
        },
        areaServed: data.areaServed || {
          "@type": "City",
          name: "San Antonio",
        },
        offers: data.price
          ? {
              "@type": "Offer",
              price: data.price,
              priceCurrency: "USD",
            }
          : undefined,
      };

    case "article":
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: data.headline,
        author: {
          "@type": "Person",
          name: data.author,
        },
        datePublished: data.datePublished,
        dateModified: data.dateModified || data.datePublished,
        image: data.image,
        publisher: {
          "@type": "Organization",
          name: data.publisherName || "ProbatesATX",
          logo: data.publisherLogo
            ? { "@type": "ImageObject", url: data.publisherLogo }
            : undefined,
        },
        mainEntityOfPage: data.url,
      };

    case "faq":
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: (data.items || []).map(
          (item: { question: string; answer: string }) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })
        ),
      };

    case "breadcrumb":
      return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: (data.items || []).map(
          (item: { name: string; url: string }, i: number) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: item.url,
          })
        ),
      };

    case "howto":
      return {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: data.name,
        description: data.description,
        step: (data.steps || []).map(
          (step: { name: string; text: string }, i: number) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: step.name,
            text: step.text,
          })
        ),
      };

    default:
      return {};
  }
}

export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  const schema = buildSchema(type, data);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
