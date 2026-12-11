import type { LdoJsonldContext, LdSet } from "@ldo/ldo";

/**
 * =============================================================================
 * Typescript Typings for post
 * =============================================================================
 */

/**
 * PostSh Type
 */
export interface PostSh {
  "@id"?: string;
  "@context"?: LdoJsonldContext;
  /**
   * The publisher of the creative work.
   */
  publisher: LdSet<{ "@id": string }>;
  /**
   * A media object that encodes this CreativeWork. This property is a synonym for encoding.
   */
  image?: { "@id": string };
  /**
   * The actual body of the article.
   */
  articleBody?: string;
  /**
   * Date when this media object was uploaded to this site.
   */
  uploadDate: string;
  type: LdSet<
    | { "@id": "SocialMediaPosting" }
    | { "@id": "CreativeWork" }
    | { "@id": "Thing" }
  >;
}
