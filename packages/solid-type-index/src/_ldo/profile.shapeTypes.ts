import type { ShapeType } from "@ldo/ldo";
import { profileContext } from "./profile.context";
import type { TypeIndexProfile } from "./profile.typings";

/**
 * =============================================================================
 * LDO ShapeTypes profile
 * =============================================================================
 */

/**
 * TypeIndexProfile ShapeType
 */
export const TypeIndexProfileShapeType: ShapeType<TypeIndexProfile> = {
  context: profileContext,
};
