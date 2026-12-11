import type { ShapeType } from "@ldo/ldo";
import { solidProfileContext } from "./solidProfile.context";
import type {
  AddressShape,
  EmailShape,
  PhoneNumberShape,
  RSAPublicKeyShape,
  SolidProfileShape,
  TrustedAppShape,
} from "./solidProfile.typings";

/**
 * =============================================================================
 * LDO ShapeTypes solidProfile
 * =============================================================================
 */

/**
 * SolidProfileShape ShapeType
 */
export const SolidProfileShapeShapeType: ShapeType<SolidProfileShape> = {
  context: solidProfileContext,
};

/**
 * AddressShape ShapeType
 */
export const AddressShapeShapeType: ShapeType<AddressShape> = {
  context: solidProfileContext,
};

/**
 * EmailShape ShapeType
 */
export const EmailShapeShapeType: ShapeType<EmailShape> = {
  context: solidProfileContext,
};

/**
 * PhoneNumberShape ShapeType
 */
export const PhoneNumberShapeShapeType: ShapeType<PhoneNumberShape> = {
  context: solidProfileContext,
};

/**
 * TrustedAppShape ShapeType
 */
export const TrustedAppShapeShapeType: ShapeType<TrustedAppShape> = {
  context: solidProfileContext,
};

/**
 * RSAPublicKeyShape ShapeType
 */
export const RSAPublicKeyShapeShapeType: ShapeType<RSAPublicKeyShape> = {
  context: solidProfileContext,
};
