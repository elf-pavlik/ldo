import type { LdoJsonldContext, LdSet } from "@ldo/ldo";

/**
 * =============================================================================
 * Typescript Typings for solid
 * =============================================================================
 */

/**
 * Container Type
 */
export interface Container {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  /**
   * size of this container
   */
  size?: number;
  /**
   * Date modified
   */
  modified?: string;
  mtime?: number;
  /**
   * A container on a Solid server
   */
  type: LdSet<{ "@id": "Container" } | { "@id": "Resource" }>;
  /**
   * Defines a Solid Resource
   */
  contains?: LdSet<Resource>;
}

/**
 * Resource Type
 */
export interface Resource {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  /**
   * Any resource on a Solid server
   */
  type: LdSet<{ "@id": "Resource" } | { "@id": "Resource_2" }>;
  /**
   * Date modified
   */
  modified?: string;
  mtime?: number;
  /**
   * size of this container
   */
  size?: number;
}

/**
 * ProfileWithStorage Type
 */
export interface ProfileWithStorage {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  storage?: LdSet<{ "@id": string }>;
}
