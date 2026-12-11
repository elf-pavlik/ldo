import type { ShapeType } from "@ldo/ldo";
import { solidProfileContext } from "./solidProfile.context";
import type {
  TrustedAppShape,
  SolidProfileShape,
  PhoneNumberShape,
  RSAPublicKeyShape,
  EmailShape,
  AddressShape,
} from "./solidProfile.typings";

/**
 * =============================================================================
 * LDO ShapeTypes solidProfile
 * =============================================================================
 */

/**
 * TrustedAppShape ShapeType
 */
export const TrustedAppShapeType: ShapeType<TrustedAppShape> = {
  context: solidProfileContext,
};

/**
 * SolidProfileShape ShapeType
 */
export const SolidProfileShapeType: ShapeType<SolidProfileShape> = {
  context: solidProfileContext,
};

/**
 * PhoneNumberShape ShapeType
 */
export const PhoneNumberShapeType: ShapeType<PhoneNumberShape> = {
  context: solidProfileContext,
};

/**
 * RSAPublicKeyShape ShapeType
 */
export const RSAPublicKeyShapeType: ShapeType<RSAPublicKeyShape> = {
  context: solidProfileContext,
};

/**
 * EmailShape ShapeType
 */
export const EmailShapeType: ShapeType<EmailShape> = {
  context: solidProfileContext,
};

/**
 * AddressShape ShapeType
 */
export const AddressShapeType: ShapeType<AddressShape> = {
  context: solidProfileContext,
};
