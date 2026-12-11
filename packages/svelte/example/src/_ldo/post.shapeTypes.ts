import type { ShapeType } from "@ldo/ldo";
import { postContext } from "./post.context";
import type { PostSh } from "./post.typings";

/**
 * =============================================================================
 * LDO ShapeTypes post
 * =============================================================================
 */

/**
 * PostSh ShapeType
 */
export const PostShShapeType: ShapeType<PostSh> = {
  context: postContext,
};
