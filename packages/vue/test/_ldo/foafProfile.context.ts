import type { LdoJsonldContext } from "@ldo/ldo";

/**
 * =============================================================================
 * foafProfileContext: JSON-LD Context for foafProfile
 * =============================================================================
 */
export const foafProfileContext: LdoJsonldContext = {
  "@version": "1.1",
  foaf: "http://xmlns.com/foaf/0.1/",
  linkml: "https://w3id.org/linkml/",
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  schema: "http://schema.org/",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  img: "http://xmlns.com/foaf/0.1/img",
  knows: {
    "@id": "http://xmlns.com/foaf/0.1/knows",
    "@container": "@set",
  },
  name: "http://xmlns.com/foaf/0.1/name",
  type: {
    "@id": "@type",
  },
  Person: {
    "@id": "http://xmlns.com/foaf/0.1/Person",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
};
