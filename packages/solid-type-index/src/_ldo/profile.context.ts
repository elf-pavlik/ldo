import type { LdoJsonldContext } from "@ldo/ldo";

/**
 * =============================================================================
 * profileContext: JSON-LD Context for profile
 * =============================================================================
 */
export const profileContext: LdoJsonldContext = {
  "@version": "1.1",
  linkml: "https://w3id.org/linkml/",
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  rdfs: "http://www.w3.org/2000/01/rdf-schema#",
  schema: "http://schema.org/",
  sh: "http://www.w3.org/ns/shacl#",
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
