import type { LdoJsonldContext } from "@ldo/ldo";

/**
 * =============================================================================
 * typeIndexContext: JSON-LD Context for typeIndex
 * =============================================================================
 */
export const typeIndexContext: LdoJsonldContext = {
  "@version": "1.1",
  linkml: "https://w3id.org/linkml/",
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  rdfs: "http://www.w3.org/2000/01/rdf-schema#",
  schema: "http://schema.org/",
  sh: "http://www.w3.org/ns/shacl#",
  solid: "http://www.w3.org/ns/solid/terms#",
  srs: "https://shaperepo.com/schemas/solidProfile#",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  forClass: {
    "@id": "http://www.w3.org/ns/solid/terms#forClass",
    "@type": "@id",
  },
  instance: {
    "@id": "http://www.w3.org/ns/solid/terms#instance",
    "@type": "@id",
    "@container": "@set",
  },
  instanceContainer: {
    "@id": "http://www.w3.org/ns/solid/terms#instanceContainer",
    "@type": "@id",
    "@container": "@set",
  },
  type: {
    "@id": "@type",
  },
  ListedDocument: "http://www.w3.org/ns/solid/terms#ListedDocument",
  TypeIndex: "http://www.w3.org/ns/solid/terms#TypeIndex",
  TypeIndexDocument: {
    "@id": "http://www.w3.org/ns/solid/terms#TypeIndexDocument",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
  TypeRegistration: {
    "@id": "http://www.w3.org/ns/solid/terms#TypeRegistration",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
};
