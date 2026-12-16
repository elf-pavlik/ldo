import type { LinkMlSlotDefinition, ResolvedLinkMlSchema } from "./types.js";
import { isRdfTypeSlot } from "./util.js";

/**
 * How a LinkML range is represented in the generated TypeScript
 */
export type RangeType =
  | { kind: "primitive"; tsType: string }
  | { kind: "nodeReference" }
  | { kind: "class"; name: string }
  | {
      kind: "enum";
      name: string;
      values: { name: string; iri?: string }[];
    };

const primitiveRanges: Record<string, string> = {
  string: "string",
  ncname: "string",
  curie: "string",
  objectidentifier: "string",
  nodeidentifier: "string",
  jsonpointer: "string",
  jsonpath: "string",
  sparqlpath: "string",
  integer: "number",
  long: "number",
  int: "number",
  float: "number",
  double: "number",
  decimal: "number",
  boolean: "boolean",
  date: "string",
  datetime: "string",
  time: "string",
  date_or_datetime: "string",
};

const nodeReferenceRanges = new Set(["uri", "uriorcurie"]);

const bases: Record<string, string | "nodeReference"> = {
  str: "string",
  int: "number",
  float: "number",
  double: "number",
  decimal: "number",
  bool: "boolean",
  XSDDate: "string",
  XSDDateTime: "string",
  XSDTime: "string",
  XSDDuration: "string",
  XSDAnyURI: "nodeReference",
  URI: "nodeReference",
  Curie: "string",
};

/**
 * Resolves the TypeScript representation of a LinkML range
 */
export function rangeToTsType(
  range: string,
  schema: ResolvedLinkMlSchema,
): RangeType {
  if (range === "Any") {
    return { kind: "primitive", tsType: "string" };
  }
  if (schema.classes?.[range]) {
    return { kind: "class", name: range };
  }
  const enumDef = schema.enums?.[range];
  if (enumDef) {
    return {
      kind: "enum",
      name: range,
      values: Object.entries(enumDef.permissible_values ?? {}).map(
        ([valueName, valueDef]) => ({
          name: valueName,
          iri: valueDef.meaning,
        }),
      ),
    };
  }
  return resolveBuiltinRange(range, schema, new Set());
}

function resolveBuiltinRange(
  range: string,
  schema: ResolvedLinkMlSchema,
  seen: Set<string>,
): RangeType {
  if (primitiveRanges[range]) {
    return { kind: "primitive", tsType: primitiveRanges[range] };
  }
  if (nodeReferenceRanges.has(range)) return { kind: "nodeReference" };
  // Custom types can be defined in terms of other types
  const typeDef = schema.types?.[range];
  if (typeDef && !seen.has(range)) {
    seen.add(range);
    if (typeDef.base) {
      const base = bases[typeDef.base];
      if (base === "nodeReference") return { kind: "nodeReference" };
      if (base) return { kind: "primitive", tsType: base };
    }
    if (typeDef.typeof) {
      return resolveBuiltinRange(typeDef.typeof, schema, seen);
    }
  }
  return { kind: "primitive", tsType: "string" };
}

/**
 * Returns the TypeScript type of a slot's values, before any `LdSet` wrapping
 */
export function slotValueType(
  schema: ResolvedLinkMlSchema,
  slotName: string,
  slot: LinkMlSlotDefinition,
): string {
  const range = rangeToTsType(
    slot.range ?? schema.default_range ?? "string",
    schema,
  );
  if (isRdfTypeSlot(schema, slotName, slot)) {
    return range.kind === "enum"
      ? enumToNodeReferenceUnion(range.values)
      : `{ "@id": string }`;
  }
  switch (range.kind) {
    case "primitive":
      return range.tsType;
    case "nodeReference":
      return `{ "@id": string }`;
    case "class":
      return range.name;
    case "enum":
      return enumToUnion(range.values);
  }
}

function enumToUnion(values: { name: string; iri?: string }[]): string {
  if (values.length === 0) return "string";
  return values
    .map((value) =>
      value.iri
        ? `{ "@id": ${JSON.stringify(value.name)} }`
        : JSON.stringify(value.name),
    )
    .join(" | ");
}

function enumToNodeReferenceUnion(
  values: { name: string; iri?: string }[],
): string {
  if (values.length === 0) return `{ "@id": string }`;
  return values
    .map((value) => `{ "@id": ${JSON.stringify(value.name)} }`)
    .join(" | ");
}
