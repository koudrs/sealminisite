import { SERVICE_KEYS, SITE, type ServiceKey } from "@/lib/site";

export function getJsonLd(
  locale: string,
  description: string,
  service: (key: ServiceKey) => { name: string; description: string }
) {
  const business = `${SITE.url}/#business`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": business,
        name: SITE.name,
        url: SITE.url,
        description,
        foundingDate: String(SITE.foundingYear),
        email: SITE.email,
        telephone: SITE.phone.e164,
        image: `${SITE.url}/${locale}/opengraph-image`,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address.street,
          addressLocality: SITE.address.city,
          addressRegion: SITE.address.state,
          postalCode: SITE.address.zip,
          addressCountry: SITE.address.country,
        },
        knowsLanguage: ["en", "es"],
        makesOffer: SERVICE_KEYS.map((key) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", ...service(key) },
        })),
      },
      {
        "@type": "WebSite",
        name: SITE.name,
        url: `${SITE.url}/${locale}`,
        inLanguage: locale,
        publisher: { "@id": business },
      },
    ],
  };
}
