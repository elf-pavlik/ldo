import type { LdoJsonldContext } from "@ldo/ldo";

/**
 * =============================================================================
 * profileContext: JSON-LD Context for profile
 * =============================================================================
 */
export const profileContext: LdoJsonldContext = {
  "@version": "1.1",
  linkml: "https://w3id.org/linkml/",
  schema: "http://schema.org/",
  solid: "http://www.w3.org/ns/solid/terms#",
  srs: "https://shaperepo.com/schemas/solidProfile#",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  privateTypeIndex: {
    "@id": "http://www.w3.org/ns/solid/terms#privateTypeIndex",
    "@type": "@id",
    "@container": "@set",
  },
  publicTypeIndex: {
    "@id": "http://www.w3.org/ns/solid/terms#publicTypeIndex",
    "@type": "@id",
    "@container": "@set",
  },
  type: {
    "@id": "@type",
  },
  TypeIndexProfile: {
    "@id": "https://shaperepo.com/schemas/solidProfile#TypeIndexProfile",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
};
