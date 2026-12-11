import type { LdoJsonldContext } from "@ldo/ldo";

/**
 * =============================================================================
 * solidProfileContext: JSON-LD Context for solidProfile
 * =============================================================================
 */
export const solidProfileContext: LdoJsonldContext = {
  "@version": "1.1",
  acl: "http://www.w3.org/ns/auth/acl#",
  cert: "http://www.w3.org/ns/auth/cert#",
  foaf: "http://xmlns.com/foaf/0.1/",
  ldp: "http://www.w3.org/ns/ldp#",
  linkml: "https://w3id.org/linkml/",
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  rdfs: "http://www.w3.org/2000/01/rdf-schema#",
  schem: "http://schema.org/",
  schema: "http://schema.org/",
  sh: "http://www.w3.org/ns/shacl#",
  solid: "http://www.w3.org/ns/solid/terms#",
  sp: "http://www.w3.org/ns/pim/space#",
  srs: "https://shaperepo.com/schemas/solidProfile#",
  vcard: "http://www.w3.org/2006/vcard/ns#",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  account: {
    "@id": "http://www.w3.org/ns/solid/terms#account",
    "@type": "@id",
  },
  countryName: "http://www.w3.org/2006/vcard/ns#country-name",
  exponent: "http://www.w3.org/ns/auth/cert#exponent",
  fn: "http://www.w3.org/2006/vcard/ns#fn",
  hasAddress: {
    "@id": "http://www.w3.org/2006/vcard/ns#hasAddress",
    "@type": "@id",
    "@container": "@set",
  },
  hasEmail: {
    "@id": "http://www.w3.org/2006/vcard/ns#hasEmail",
    "@type": "@id",
    "@container": "@set",
  },
  hasPhoto: {
    "@id": "http://www.w3.org/2006/vcard/ns#hasPhoto",
    "@type": "@id",
  },
  hasTelephone: {
    "@id": "http://www.w3.org/2006/vcard/ns#hasTelephone",
    "@type": "@id",
    "@container": "@set",
  },
  img: "http://xmlns.com/foaf/0.1/img",
  inbox: {
    "@id": "http://www.w3.org/ns/ldp#inbox",
    "@type": "@id",
  },
  key: {
    "@id": "http://www.w3.org/ns/auth/cert#key",
    "@type": "@id",
    "@container": "@set",
  },
  knows: {
    "@id": "http://xmlns.com/foaf/0.1/knows",
    "@container": "@set",
    "@context": {
      type: {
        "@id": "http://www.w3.org/1999/02/22-rdf-syntax-ns#type",
        "@type": "@vocab",
        "@container": "@set",
      },
    },
  },
  locality: "http://www.w3.org/2006/vcard/ns#locality",
  mode: {
    "@id": "http://www.w3.org/ns/auth/acl#mode",
    "@type": "@vocab",
    "@container": "@set",
  },
  modulus: "http://www.w3.org/ns/auth/cert#modulus",
  name: "http://xmlns.com/foaf/0.1/name",
  organizationName: "http://www.w3.org/2006/vcard/ns#organization-name",
  origin: {
    "@id": "http://www.w3.org/ns/auth/acl#origin",
    "@type": "@id",
  },
  phone: "http://www.w3.org/2006/vcard/ns#phone",
  postalCode: "http://www.w3.org/2006/vcard/ns#postal-code",
  preferencesFile: {
    "@id": "http://www.w3.org/ns/pim/space#preferencesFile",
    "@type": "@id",
  },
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
  region: "http://www.w3.org/2006/vcard/ns#region",
  role: "http://www.w3.org/2006/vcard/ns#role",
  storage: {
    "@id": "http://www.w3.org/ns/pim/space#storage",
    "@type": "@id",
    "@container": "@set",
  },
  streetAddress: "http://www.w3.org/2006/vcard/ns#street-address",
  trustedApp: {
    "@id": "http://www.w3.org/ns/auth/acl#trustedApp",
    "@type": "@id",
    "@container": "@set",
  },
  type: {
    "@id": "@type",
  },
  value: {
    "@id": "http://www.w3.org/2006/vcard/ns#value",
    "@type": "@id",
  },
  Append: "http://www.w3.org/ns/auth/acl#Append",
  Control: "http://www.w3.org/ns/auth/acl#Control",
  Dom: "http://www.w3.org/2006/vcard/ns#Dom",
  Home: "http://www.w3.org/2006/vcard/ns#Home",
  ISDN: "http://www.w3.org/2006/vcard/ns#ISDN",
  Internet: "http://www.w3.org/2006/vcard/ns#Internet",
  Intl: "http://www.w3.org/2006/vcard/ns#Intl",
  Label: "http://www.w3.org/2006/vcard/ns#Label",
  Parcel: "http://www.w3.org/2006/vcard/ns#Parcel",
  Person: "http://xmlns.com/foaf/0.1/Person",
  Postal: "http://www.w3.org/2006/vcard/ns#Postal",
  Pref: "http://www.w3.org/2006/vcard/ns#Pref",
  Read: "http://www.w3.org/ns/auth/acl#Read",
  Work: "http://www.w3.org/2006/vcard/ns#Work",
  Write: "http://www.w3.org/ns/auth/acl#Write",
  X400: "http://www.w3.org/2006/vcard/ns#X400",
  TrustedAppShape: {
    "@id": "https://shaperepo.com/schemas/solidProfile#TrustedAppShape",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
  SolidProfileShape: {
    "@id": "http://xmlns.com/foaf/0.1/Person",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
  PhoneNumberShape: {
    "@id": "https://shaperepo.com/schemas/solidProfile#PhoneNumberShape",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
  RSAPublicKeyShape: {
    "@id": "https://shaperepo.com/schemas/solidProfile#RSAPublicKeyShape",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
  EmailShape: {
    "@id": "https://shaperepo.com/schemas/solidProfile#EmailShape",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
  AddressShape: {
    "@id": "https://shaperepo.com/schemas/solidProfile#AddressShape",
    "@context": {
      type: {
        "@id": "@type",
      },
    },
  },
};
