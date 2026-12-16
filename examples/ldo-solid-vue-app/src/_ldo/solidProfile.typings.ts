import type { LdoJsonldContext, LdSet } from "@ldo/ldo";

/**
 * =============================================================================
 * Typescript Typings for solidProfile
 * =============================================================================
 */

/**
 * PhoneNumberShape Type
 */
export interface PhoneNumberShape {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  /**
   * The type of Phone Number
   */
  type?:
    | { "@id": "Dom" }
    | { "@id": "Home" }
    | { "@id": "ISDN" }
    | { "@id": "Internet" }
    | { "@id": "Intl" }
    | { "@id": "Label" }
    | { "@id": "Parcel" }
    | { "@id": "Postal" }
    | { "@id": "Pref" }
    | { "@id": "Work" }
    | { "@id": "X400" };
  /**
   * The value of a phone number as a tel link (Example <tel:555-555-5555>)
   */
  value: { "@id": string };
}

/**
 * AddressShape Type
 */
export interface AddressShape {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  /**
   * The user's postal code
   */
  postal_code?: string;
  /**
   * The name of the user's region (State, Province etc.) of residence
   */
  region?: string;
  /**
   * The user's street address
   */
  street_address?: string;
  /**
   * The name of the user's locality (City, Town etc.) of residence
   */
  locality?: string;
  /**
   * The name of the user's country of residence
   */
  country_name?: string;
}

/**
 * TrustedAppShape Type
 */
export interface TrustedAppShape {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  /**
   * The level of access provided to this origin
   */
  mode: LdSet<
    | { "@id": "Append" }
    | { "@id": "Control" }
    | { "@id": "Read" }
    | { "@id": "Write" }
  >;
  /**
   * The app origin the user trusts
   */
  origin: { "@id": string };
}

/**
 * Person Type
 */
export interface Person {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  /**
   * The person's email.
   */
  hasEmail?: LdSet<EmailShape>;
  /**
   * An alternate way to define a person's name.
   */
  name?: string;
  /**
   * The name of the person's role in their organization
   */
  role?: string;
  /**
   * The user's LDP inbox to which apps can post notifications
   */
  inbox: { "@id": string };
  /**
   * The name of the organization with which the person is affiliated
   */
  organization_name?: string;
  /**
   * The formatted name of a person. Example: John Smith
   */
  fn?: string;
  /**
   * A registry of all types used on the user's Pod (for public access)
   */
  publicTypeIndex?: LdSet<{ "@id": string }>;
  /**
   * The location of a Solid storage server related to this WebId
   */
  storage?: LdSet<{ "@id": string }>;
  /**
   * The user's account
   */
  account?: { "@id": string };
  /**
   * A link to the person's photo
   */
  hasPhoto?: { "@id": string };
  /**
   * An alternative way to define a person's telephone number using a string
   */
  phone?: string;
  /**
   * A list of WebIds for all the people this user knows.
   */
  knows?: LdSet<{ "@id": string }>;
  /**
   * Person's telephone number
   */
  hasTelephone?: LdSet<PhoneNumberShape>;
  /**
   * The person's street address.
   */
  hasAddress?: LdSet<AddressShape>;
  /**
   * A registry of all types used on the user's Pod (for private access only)
   */
  privateTypeIndex?: LdSet<{ "@id": string }>;
  /**
   * Photo link but in string form
   */
  img?: string;
  /**
   * The user's preferences
   */
  preferencesFile?: { "@id": string };
  /**
   * A list of RSA public keys that are associated with private keys the user holds.
   */
  key?: LdSet<RSAPublicKeyShape>;
  /**
   * A list of app origins that are trusted by this user
   */
  trustedApp?: LdSet<TrustedAppShape>;
  /**
   * Defines the node as a Person (from Schema.org) | Defines the node as a Person (from foaf)
   */
  type: LdSet<{ "@id": "Person" } | { "@id": "Person_2" }>;
}

/**
 * RSAPublicKeyShape Type
 */
export interface RSAPublicKeyShape {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  /**
   * RSA Modulus
   */
  modulus: string;
  /**
   * RSA Exponent
   */
  exponent: number;
}

/**
 * EmailShape Type
 */
export interface EmailShape {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  /**
   * The type of email.
   */
  type?:
    | { "@id": "Dom" }
    | { "@id": "Home" }
    | { "@id": "ISDN" }
    | { "@id": "Internet" }
    | { "@id": "Intl" }
    | { "@id": "Label" }
    | { "@id": "Parcel" }
    | { "@id": "Postal" }
    | { "@id": "Pref" }
    | { "@id": "Work" }
    | { "@id": "X400" };
  /**
   * The value of an email as a mailto link (Example <mailto:jane@example.com>)
   */
  value: { "@id": string };
}
