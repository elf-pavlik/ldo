import type { ShapeType } from "@ldo/ldo";
import { solidContext } from "./solid.context";
import type { Container, Resource, ProfileWithStorage } from "./solid.typings";

/**
 * =============================================================================
 * LDO ShapeTypes solid
 * =============================================================================
 */

/**
 * Container ShapeType
 */
export const ContainerShapeType: ShapeType<Container> = {
  context: solidContext,
};

/**
 * Resource ShapeType
 */
export const ResourceShapeType: ShapeType<Resource> = {
  context: solidContext,
};

/**
 * ProfileWithStorage ShapeType
 */
export const ProfileWithStorageShapeType: ShapeType<ProfileWithStorage> = {
  context: solidContext,
};
