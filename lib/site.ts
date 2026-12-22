/** Single source for company facts. Change them here and every page follows. */
export const SITE = {
  name: "Seal Logistics",
  url: "https://seallog.com",
  foundingYear: 2015,
  email: "info@seallog.com",
  phone: { display: "(786) 400-6782", e164: "+17864006782" },
  address: {
    street: "8450 NW 70th St",
    city: "Miami",
    state: "FL",
    zip: "33166",
    country: "US",
  },
} as const;

export const ADDRESS_LINE_2 = `${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}`;

const mapQuery = encodeURIComponent(`${SITE.address.street}, ${ADDRESS_LINE_2}`);
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${mapQuery}&z=15&output=embed`;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

export const SERVICE_KEYS = [
  "warehousing",
  "forwarding",
  "air",
  "ocean",
  "consolidation",
  "delivery",
] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];
