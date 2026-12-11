import type {
  LinkMlClassDefinition,
  LinkMlSlotDefinition,
  ResolvedLinkMlSchema,
} from "./types.js";

export const RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type";

/**
 * Expands a CURIE (or a plain name using the schema's `default_prefix`) into a
 * full IRI. Full IRIs are returned unchanged.
 */
export function expandIri(
  value: string | undefined,
  schema: ResolvedLinkMlSchema,
): string | undefined {
  if (!value) return undefined;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(value) || value.startsWith("urn:")) {
    return value;
  }
  const [prefix, ...rest] = value.split(":");
  if (rest.length > 0) {
    const namespace = schema.prefixes?.[prefix];
    return namespace ? `${namespace}${rest.join(":")}` : value;
  }
  const defaultPrefix =
    schema.prefixes?.[schema.default_prefix ?? ""] ?? schema.prefixes?.[""];
  return defaultPrefix ? `${defaultPrefix}${value}` : value;
}

/**
 * Returns the local name of an IRI (everything after the last `#` or `/`)
 */
export function localName(iri: string): string {
  const hashIndex = iri.lastIndexOf("#");
  if (hashIndex >= 0) return iri.slice(hashIndex + 1);
  const slashIndex = iri.lastIndexOf("/");
  if (slashIndex >= 0) return iri.slice(slashIndex + 1);
  return iri;
}

/**
 * Returns the IRI of a LinkML class, either from `class_uri` or derived from the
 * schema's `default_prefix`.
 */
export function getClassUri(
  schema: ResolvedLinkMlSchema,
  className: string,
): string {
  const classDef = schema.classes?.[className];
  return (
    expandIri(classDef?.class_uri, schema) ??
    expandIri(className, schema) ??
    className
  );
}

/**
 * Returns the IRI of a slot, either from `slot_uri` or derived from the
 * schema's `default_prefix`.
 */
export function getSlotUri(
  schema: ResolvedLinkMlSchema,
  slotName: string,
  slot: LinkMlSlotDefinition,
): string {
  return (
    expandIri(slot.slot_uri, schema) ?? expandIri(slotName, schema) ?? slotName
  );
}

/**
 * Returns all the slots of a class, merging `attributes` with the schema-level
 * `slots` that the class references.
 */
export function getClassSlots(
  schema: ResolvedLinkMlSchema,
  classDef: LinkMlClassDefinition,
): [string, LinkMlSlotDefinition][] {
  const slots: [string, LinkMlSlotDefinition][] = [];
  (classDef.slots ?? []).forEach((slotName) => {
    const slot = schema.slots?.[slotName];
    if (slot) slots.push([slotName, slot]);
  });
  Object.entries(classDef.attributes ?? {}).forEach(([slotName, slot]) => {
    const existingIndex = slots.findIndex(([name]) => name === slotName);
    if (existingIndex >= 0) {
      slots[existingIndex] = [slotName, slot];
    } else {
      slots.push([slotName, slot]);
    }
  });
  return slots;
}

/**
 * Returns true if the given slot represents the `rdf:type` of a node
 */
export function isRdfTypeSlot(
  schema: ResolvedLinkMlSchema,
  slotName: string,
  slot: LinkMlSlotDefinition,
): boolean {
  return slotName === "type" || getSlotUri(schema, slotName, slot) === RDF_TYPE;
}
