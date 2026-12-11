import type { ShapeType } from "@ldo/ldo";
import { typeIndexContext } from "./typeIndex.context";
import type { TypeIndexDocument, TypeRegistration } from "./typeIndex.typings";

/**
 * =============================================================================
 * LDO ShapeTypes typeIndex
 * =============================================================================
 */

/**
 * TypeIndexDocument ShapeType
 */
export const TypeIndexDocumentShapeType: ShapeType<TypeIndexDocument> = {
  context: typeIndexContext,
};

/**
 * TypeRegistration ShapeType
 */
export const TypeRegistrationShapeType: ShapeType<TypeRegistration> = {
  context: typeIndexContext,
};
