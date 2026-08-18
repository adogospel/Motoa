import {
  siteConfig,
} from "@/config/site.config";

const OrganizationSchema = () => {
  const origin =
    typeof window !==
    "undefined"
      ? window.location.origin
      : "";

  const socialLinks =
    Object.values(
      siteConfig.social
    ).filter(Boolean);

  const schema = {
    "@context":
      "https://schema.org",

    "@type":
      "Organization",

    name:
      siteConfig.name,

    alternateName:
      siteConfig.shortName,

    description:
      siteConfig.seo
        .defaultDescription,

    url: origin,

    email:
      siteConfig.email,

    telephone:
      siteConfig.phones
        .headOffice[0],

    address: {
      "@type":
        "PostalAddress",

      addressLocality:
        "Douala",

      addressCountry:
        "CM",
    },

    areaServed: [
      "Cameroun",
      "Tchad",
      "République centrafricaine",
      "Gabon",
      "Zone CEMAC",
    ],

    contactPoint: [
      {
        "@type":
          "ContactPoint",

        telephone:
          siteConfig.phones
            .headOffice[0],

        contactType:
          "customer service",

        availableLanguage: [
          "French",
          "English",
        ],
      },
    ],

    ...(socialLinks.length
      ? {
          sameAs:
            socialLinks,
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html:
          JSON.stringify(
            schema
          ),
      }}
    />
  );
};

export default OrganizationSchema;