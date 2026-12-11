import type { ShapeType } from "@ldo/ldo";
import { foafProfileContext } from "./foafProfile.context";
import type { FoafProfile } from "./foafProfile.typings";

/**
 * =============================================================================
 * LDO ShapeTypes foafProfile
 * =============================================================================
 */

/**
 * FoafProfile ShapeType
 */
export const FoafProfileShapeType: ShapeType<FoafProfile> = {
  context: foafProfileContext,
};
