import { ShapeType } from "@ldo/ldo";
import { postContext } from "./post.context";
import { PostSh } from "./post.typings";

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
