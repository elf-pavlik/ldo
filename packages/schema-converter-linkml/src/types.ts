import type { LdoJsonldContext } from "@ldo/ldo";

/**
 * A slot (property) of a LinkML class, as found in a resolved LinkML schema
 */
export interface LinkMlSlotDefinition {
  slot_uri?: string;
  range?: string;
  description?: string;
  required?: boolean;
  multivalued?: boolean;
  identifier?: boolean;
  inverse?: string;
  any_of?: LinkMlSlotDefinition[];
  annotations?: Record<string, unknown>;
}

/**
 * A class of a LinkML schema
 */
export interface LinkMlClassDefinition {
  class_uri?: string;
  description?: string;
  is_a?: string;
  attributes?: Record<string, LinkMlSlotDefinition>;
  slots?: string[];
  annotations?: Record<string, unknown>;
}

/**
 * An enumeration of a LinkML schema
 */
export interface LinkMlEnumDefinition {
  description?: string;
  permissible_values?: Record<
    string,
    { meaning?: string; description?: string }
  >;
}

/**
 * A custom type of a LinkML schema
 */
export interface LinkMlTypeDefinition {
  uri?: string;
  typeof?: string;
  base?: string;
  description?: string;
}

/**
 * A LinkML schema as returned by the `linkml` generator of `@neverblink/linkml`
 * (imports already merged in)
 */
export interface ResolvedLinkMlSchema {
  id?: string;
  name?: string;
  prefixes?: Record<string, string>;
  default_prefix?: string;
  default_range?: string;
  classes?: Record<string, LinkMlClassDefinition>;
  slots?: Record<string, LinkMlSlotDefinition>;
  enums?: Record<string, LinkMlEnumDefinition>;
  types?: Record<string, LinkMlTypeDefinition>;
}

/**
 * A single generated TypeScript declaration
 */
export interface LinkMlTyping {
  /** The name of the generated TypeScript type */
  name: string;
  /** The TypeScript source of the generated type */
  typingString: string;
}

/**
 * The result of converting a LinkML schema into LDO typings
 */
export interface LinkMlTypingReturn {
  /** All generated declarations, joined together with the `@ldo/ldo` import */
  typingsString: string;
  /** One entry for every generated declaration */
  typings: LinkMlTyping[];
}

/**
 * The result of converting a LinkML schema: typings plus the JSON-LD context
 * that goes with them
 */
export type LinkMlConversion = [LinkMlTypingReturn, LdoJsonldContext];
