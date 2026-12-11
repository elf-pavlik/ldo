import type { LdoJsonldContext } from "@ldo/ldo";

/**
 * =============================================================================
 * wacContext: JSON-LD Context for wac
 * =============================================================================
 */
export const wacContext: LdoJsonldContext = {
  "@version": "1.1",
  acl: "http://www.w3.org/ns/auth/acl#",
  acls: "http://www.w3.org/ns/auth/acls#",
  foaf: "http://xmlns.com/foaf/0.1/",
  linkml: "https://w3id.org/linkml/",
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  rdfs: "http://www.w3.org/2000/01/rdf-schema#",
  schema: "http://schema.org/",
  sh: "http://www.w3.org/ns/shacl#",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  accessTo: {
    "@id": "http://www.w3.org/ns/auth/acl#accessTo",
    "@type": "@id",
  },
  agent: {
    "@id": "http://www.w3.org/ns/auth/acl#agent",
    "@type": "@id",
    "@container": "@set",
  },
  agentClass: {
    "@id": "http://www.w3.org/ns/auth/acl#agentClass",
    "@type": "@vocab",
    "@container": "@set",
  },
  agentGroup: {
    "@id": "http://www.w3.org/ns/auth/acl#agentGroup",
    "@type": "@id",
    "@container": "@set",
  },
  default: {
    "@id": "http://www.w3.org/ns/auth/acl#default",
    "@type": "@id",
  },
  mode: {
    "@id": "http://www.w3.org/ns/auth/acl#mode",
    "@type": "@vocab",
    "@container": "@set",
  },
  type: {
    "@id": "@type",
  },
  Agent: "http://xmlns.com/foaf/0.1/Agent",
  Append: "http://www.w3.org/ns/auth/acl#Append",
  AuthenticatedAgent: "http://www.w3.org/ns/auth/acl#AuthenticatedAgent",
  Authorization: {
    "@id": "http://www.w3.org/ns/auth/acl#Authorization",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
  Control: "http://www.w3.org/ns/auth/acl#Control",
  Read: "http://www.w3.org/ns/auth/acl#Read",
  Write: "http://www.w3.org/ns/auth/acl#Write",
};
