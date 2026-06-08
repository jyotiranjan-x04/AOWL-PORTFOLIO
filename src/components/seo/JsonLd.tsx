export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ── Schema generators ──

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AOWL - Ad Or What Labs",
    url: "https://aowl.in",
    logo: "https://aowl.in/aowl_logo.png",
    description:
      "Creative marketing laboratory based in Odisha, India. We help brands grow through unconventional thinking.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      addressCountry: "IN",
    },
    sameAs: [
      "[PLACEHOLDER: Instagram URL]",
      "[PLACEHOLDER: LinkedIn URL]",
      "[PLACEHOLDER: Twitter URL]",
    ],
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AOWL",
    url: "https://aowl.in",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://aowl.in/notebook?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };
}

export function serviceSchema(name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: "AOWL - Ad Or What Labs",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function blogPostingSchema(args: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  author: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: args.title,
    description: args.description,
    url: args.url,
    datePublished: args.datePublished,
    author: {
      "@type": "Person",
      name: args.author,
    },
    publisher: {
      "@type": "Organization",
      name: "AOWL",
      logo: {
        "@type": "ImageObject",
        url: "https://aowl.in/aowl_logo.png",
      },
    },
    ...(args.image && { image: args.image }),
  };
}

export function creativeWorkSchema(args: {
  title: string;
  client: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: args.title,
    creator: {
      "@type": "Organization",
      name: "AOWL - Ad Or What Labs",
    },
    about: args.client,
    url: args.url,
    ...(args.image && { image: args.image }),
  };
}
