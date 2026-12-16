import type { ShapeType } from "@ldo/ldo";
import { foafProfileContext } from "./foafProfile.context";
import type { Person } from "./foafProfile.typings";

/**
 * =============================================================================
 * LDO ShapeTypes foafProfile
 * =============================================================================
 */

/**
 * Person ShapeType
 */
export const PersonShapeType: ShapeType<Person> = {
  context: foafProfileContext,
};
