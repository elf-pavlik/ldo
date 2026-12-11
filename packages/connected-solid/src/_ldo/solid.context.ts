import type { LdoJsonldContext } from "@ldo/ldo";

/**
 * =============================================================================
 * solidContext: JSON-LD Context for solid
 * =============================================================================
 */
export const solidContext: LdoJsonldContext = {
  "@version": "1.1",
  dct: "http://purl.org/dc/terms/",
  ldp: "http://www.w3.org/ns/ldp#",
  ldps: "http://www.w3.org/ns/lddps#",
  linkml: "https://w3id.org/linkml/",
  pim: "http://www.w3.org/ns/pim/space#",
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  rdfs: "http://www.w3.org/2000/01/rdf-schema#",
  schema: "http://schema.org/",
  sh: "http://www.w3.org/ns/shacl#",
  stat: "http://www.w3.org/ns/posix/stat#",
  tur: "http://www.w3.org/ns/iana/media-types/text/turtle#",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  contains: {
    "@id": "http://www.w3.org/ns/ldp#contains",
    "@type": "@id",
    "@container": "@set",
  },
  modified: "http://purl.org/dc/terms/modified",
  mtime: {
    "@id": "http://www.w3.org/ns/posix/stat#mtime",
    "@type": "http://www.w3.org/2001/XMLSchema#decimal",
  },
  size: "http://www.w3.org/ns/posix/stat#size",
  storage: {
    "@id": "http://www.w3.org/ns/pim/space#storage",
    "@type": "@id",
    "@container": "@set",
  },
  type: {
    "@id": "@type",
  },
  Container: {
    "@id": "http://www.w3.org/ns/ldp#Container",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
  Resource: {
    "@id": "http://www.w3.org/ns/ldp#Resource",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
  ProfileWithStorage: {
    "@id": "http://www.w3.org/ns/lddps#ProfileWithStorage",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
};
