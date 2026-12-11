import type { ShapeType } from "@ldo/ldo";
import { wacContext } from "./wac.context";
import type { Authorization } from "./wac.typings";

/**
 * =============================================================================
 * LDO ShapeTypes wac
 * =============================================================================
 */

/**
 * Authorization ShapeType
 */
export const AuthorizationShapeType: ShapeType<Authorization> = {
  context: wacContext,
};
