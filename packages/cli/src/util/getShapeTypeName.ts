/**
 * Returns the name of the generated `ShapeType` constant for a type name.
 *
 * Shape names often already end in `Shape` (e.g. `FoafProfileShape`), in which
 * case the suffix is not repeated: `FoafProfileShape` becomes
 * `FoafProfileShapeType` instead of `FoafProfileShapeShapeType`.
 */
export function getShapeTypeName(typeName: string): string {
  return `${typeName.replace(/Shape$/, "")}ShapeType`;
}
