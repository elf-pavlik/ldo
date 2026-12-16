import type { ShapeType } from "@ldo/ldo";
import { solidProfileContext } from "./solidProfile.context";
import type {
  PhoneNumberShape,
  AddressShape,
  TrustedAppShape,
  Person,
  RSAPublicKeyShape,
  EmailShape,
} from "./solidProfile.typings";

/**
 * =============================================================================
 * LDO ShapeTypes solidProfile
 * =============================================================================
 */

/**
 * PhoneNumberShape ShapeType
 */
export const PhoneNumberShapeType: ShapeType<PhoneNumberShape> = {
  context: solidProfileContext,
};

/**
 * AddressShape ShapeType
 */
export const AddressShapeType: ShapeType<AddressShape> = {
  context: solidProfileContext,
};

/**
 * TrustedAppShape ShapeType
 */
export const TrustedAppShapeType: ShapeType<TrustedAppShape> = {
  context: solidProfileContext,
};

/**
 * Person ShapeType
 */
export const PersonShapeType: ShapeType<Person> = {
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
