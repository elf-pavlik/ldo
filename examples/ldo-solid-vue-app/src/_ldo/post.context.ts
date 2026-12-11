import type { LdoJsonldContext } from "@ldo/ldo";

/**
 * =============================================================================
 * postContext: JSON-LD Context for post
 * =============================================================================
 */
export const postContext: LdoJsonldContext = {
  "@version": "1.1",
  ex: "https://example.com/",
  linkml: "https://w3id.org/linkml/",
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  rdfs: "http://www.w3.org/2000/01/rdf-schema#",
  schema: "http://schema.org/",
  sh: "http://www.w3.org/ns/shacl#",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  articleBody: "http://schema.org/articleBody",
  image: {
    "@id": "http://schema.org/image",
    "@type": "@id",
  },
  publisher: {
    "@id": "http://schema.org/publisher",
    "@type": "@id",
    "@container": "@set",
  },
  type: {
    "@id": "@type",
  },
  uploadDate: {
    "@id": "http://schema.org/uploadDate",
    "@type": "http://www.w3.org/2001/XMLSchema#date",
  },
  CreativeWork: "http://schema.org/CreativeWork",
  SocialMediaPosting: "http://schema.org/SocialMediaPosting",
  Thing: "http://schema.org/Thing",
  PostSh: {
    "@id": "https://example.com/PostSh",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
};
