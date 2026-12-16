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
  schema: "http://schema.org/",
  stat: "http://www.w3.org/ns/posix/stat#",
  tur: "http://www.w3.org/ns/iana/media-types/text/turtle#",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  contains: {
    "@id": "http://www.w3.org/ns/ldp#contains",
    "@container": "@set",
    "@context": {
      type: {
        "@id": "http://www.w3.org/1999/02/22-rdf-syntax-ns#type",
        "@type": "@vocab",
        "@container": "@set",
      },
    },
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
  Resource_2: "http://www.w3.org/ns/iana/media-types/text/turtle#Resource",
  ProfileWithStorage: {
    "@id": "http://www.w3.org/ns/lddps#ProfileWithStorage",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
};
