import { ShapeType } from "@ldo/ldo";
import { postContext } from "./post.context.js";
import { PostSh } from "./post.typings.js";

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
