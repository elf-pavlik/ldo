import { DataFactory } from "n3";
import type { Quad_Object, Quad_Subject, Store } from "n3";
import { rdf } from "rdf-namespaces";
import { stringify as stringifyYaml } from "yaml";

const SH = "http://www.w3.org/ns/shacl#";
const RDFS = "http://www.w3.org/2000/01/rdf-schema#";
const XSD = "http://www.w3.org/2001/XMLSchema#";
const RDF_TYPE = rdf.type;
const RDF_FIRST = "http://www.w3.org/1999/02/22-rdf-syntax-ns#first";
const RDF_REST = "http://www.w3.org/1999/02/22-rdf-syntax-ns#rest";
const RDF_NIL = "http://www.w3.org/1999/02/22-rdf-syntax-ns#nil";
const LINKML = "https://w3id.org/linkml/";

/**
 * The LinkML schema that SHACL shapes are converted into
 */
interface LinkMlSchema {
  id: string;
  name: string;
  prefixes: Record<string, string>;
  default_prefix?: string;
  default_range: string;
  imports: string[];
  classes: Record<string, LinkMlClass>;
  enums?: Record<string, LinkMlEnum>;
}

interface LinkMlClass {
  class_uri: string;
  description?: string;
  attributes: Record<string, LinkMlSlot>;
}

interface LinkMlSlot {
  slot_uri: string;
  range: string;
  required?: boolean;
  multivalued?: boolean;
  description?: string;
  annotations?: Record<string, { tag: string; value: string }>;
}

interface LinkMlEnum {
  permissible_values: Record<string, { meaning: string }>;
}

/**
 * Converts a SHACL shapes graph into a LinkML schema.
 *
 * Every `sh:NodeShape` becomes a LinkML class and every `sh:PropertyShape`
 * reachable from it through `sh:property` becomes one of its attributes:
 *
 * | SHACL                                | LinkML                        |
 * | ------------------------------------ | ----------------------------- |
 * | shape IRI, `sh:name`, `sh:targetClass` | class name                  |
 * | `sh:targetClass`, shape IRI          | `class_uri`                   |
 * | `sh:path`                            | `slot_uri`                    |
 * | `sh:datatype`                        | `range` (a builtin LinkML type) |
 * | `sh:class`, `sh:node`                | `range` (a class name)        |
 * | `sh:nodeKind` (`IRI`, `BlankNode`)   | `range: uri`                  |
 * | `sh:in`, `sh:hasValue`               | `range` (an enum of IRIs)     |
 * | `sh:minCount`                        | `required`                    |
 * | `sh:maxCount`                        | `multivalued`                 |
 * | `sh:description`, `rdfs:comment`     | `description`                 |
 *
 * The resulting LinkML schema is what `@neverblink/linkml` (the ohi LinkML
 * SDK) loads in order to generate LDO typings and a JSON-LD context.
 *
 * Inverse `sh:path`s cannot be expressed in LinkML and are recorded as an
 * `inverse_of` annotation instead.
 */
export function shaclToLinkml(
  store: Store,
  prefixes: Record<string, string>,
  options: { name?: string; id?: string } = {},
): string {
  const schema: LinkMlSchema = {
    id: options.id ?? "https://ldo.js.org/shapes/",
    name: options.name ?? "shapes",
    prefixes: {
      ...prefixes,
      linkml: LINKML,
      rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
      rdfs: RDFS,
      sh: SH,
      xsd: XSD,
    },
    default_prefix: findDefaultPrefix(prefixes),
    default_range: "string",
    imports: ["linkml:types"],
    classes: {},
  };
  const enums: Record<string, LinkMlEnum> = {};

  // Every node shape gets a class, named after the shape itself so that the
  // generated types keep the names the shapes were given.
  const nodeShapes = store.getSubjects(
    DataFactory.namedNode(RDF_TYPE),
    DataFactory.namedNode(`${SH}NodeShape`),
    null,
  );
  const classNameByShapeIri = new Map<string, string>();
  const shapes: { shape: Quad_Subject; className: string }[] = [];
  nodeShapes.forEach((nodeShape) => {
    const className = getShapeName(store, nodeShape);
    shapes.push({ shape: nodeShape, className });
    if (nodeShape.termType === "NamedNode") {
      classNameByShapeIri.set(nodeShape.value, className);
    }
  });

  // Property shapes that no node shape points at are shapes of their own.
  store
    .getSubjects(
      DataFactory.namedNode(RDF_TYPE),
      DataFactory.namedNode(`${SH}PropertyShape`),
      null,
    )
    .forEach((propertyShape) => {
      if (getParentShapes(store, propertyShape).length > 0) return;
      const className = getShapeName(store, propertyShape);
      shapes.push({ shape: propertyShape, className });
      if (propertyShape.termType === "NamedNode") {
        classNameByShapeIri.set(propertyShape.value, className);
      }
    });

  shapes.forEach(({ shape, className }) => {
    const linkMlClass: LinkMlClass = {
      class_uri: getClassUri(store, shape, schema),
      attributes: {},
    };
    const description = getDescription(store, shape);
    if (description) linkMlClass.description = description;
    schema.classes[className] = linkMlClass;

    getPropertyShapes(store, shape).forEach((propertyShape) => {
      addSlot(
        store,
        propertyShape,
        linkMlClass,
        schema,
        enums,
        className,
        classNameByShapeIri,
      );
    });
    // A property shape is a shape in its own right: its own constraints are
    // its attributes.
    if (isPropertyShape(store, shape)) {
      addSlot(
        store,
        shape,
        linkMlClass,
        schema,
        enums,
        className,
        classNameByShapeIri,
      );
    }
  });

  if (Object.keys(enums).length > 0) schema.enums = enums;
  return stringifyYaml(schema);
}

/**
 * Returns true if the given store contains SHACL shapes
 */
export function storeContainsShacl(store: Store): boolean {
  const rdfType = DataFactory.namedNode(RDF_TYPE);
  return (
    store.countQuads(
      null,
      rdfType,
      DataFactory.namedNode(`${SH}NodeShape`),
      null,
    ) > 0 ||
    store.countQuads(
      null,
      rdfType,
      DataFactory.namedNode(`${SH}PropertyShape`),
      null,
    ) > 0
  );
}

function findDefaultPrefix(
  prefixes: Record<string, string>,
): string | undefined {
  const preferred = ["ex", "schema", "srs", "solid", "foaf", ""];
  return (
    preferred.find((prefix) => !!prefixes[prefix]) ?? Object.keys(prefixes)[0]
  );
}

function getShapeName(store: Store, shape: Quad_Subject): string {
  const name = store.getObjects(
    shape,
    DataFactory.namedNode(`${SH}name`),
    null,
  )[0]?.value;
  if (name) return toTypeName(name);
  if (shape.termType === "NamedNode") {
    const fromIri = toTypeName(localName(shape.value));
    if (fromIri) return fromIri;
  }
  const targetClass = store.getObjects(
    shape,
    DataFactory.namedNode(`${SH}targetClass`),
    null,
  )[0];
  return targetClass ? toTypeName(localName(targetClass.value)) : "Shape";
}

function getClassUri(
  store: Store,
  shape: Quad_Subject,
  schema: LinkMlSchema,
): string {
  const targetClass = store.getObjects(
    shape,
    DataFactory.namedNode(`${SH}targetClass`),
    null,
  )[0];
  const iri = targetClass?.value ?? shape.value;
  return toCurie(iri, schema.prefixes);
}

function isPropertyShape(store: Store, shape: Quad_Subject): boolean {
  return (
    store.countQuads(
      shape,
      DataFactory.namedNode(RDF_TYPE),
      DataFactory.namedNode(`${SH}PropertyShape`),
      null,
    ) > 0
  );
}

function getParentShapes(
  store: Store,
  propertyShape: Quad_Subject,
): Quad_Object[] {
  return store.getSubjects(
    DataFactory.namedNode(`${SH}property`),
    propertyShape,
    null,
  );
}

function getPropertyShapes(store: Store, shape: Quad_Subject): Quad_Subject[] {
  return store
    .getObjects(shape, DataFactory.namedNode(`${SH}property`), null)
    .filter(
      (term) => term.termType === "BlankNode" || term.termType === "NamedNode",
    )
    .map((term) => term as Quad_Subject);
}

function addSlot(
  store: Store,
  propertyShape: Quad_Subject,
  linkMlClass: LinkMlClass,
  schema: LinkMlSchema,
  enums: Record<string, LinkMlEnum>,
  className: string,
  classNameByShapeIri: Map<string, string>,
): void {
  const path = getPath(store, propertyShape);
  if (!path) return;
  const isTypeSlot = path.iri === RDF_TYPE;
  const slotName = isTypeSlot
    ? "type"
    : path.inverse
    ? `is${toTypeName(localName(path.iri))}`
    : toSlotName(localName(path.iri));
  const maxCount = getNumber(store, propertyShape, `${SH}maxCount`);
  const minCount = getNumber(store, propertyShape, `${SH}minCount`);
  const description = getDescription(store, propertyShape);
  // `rdf:type` is single valued unless the shape says otherwise: `sh:hasValue`
  // pins exactly one type, `sh:in` lists the alternatives that may be present
  // together, and `sh:maxCount` decides.
  const inValues = getList(
    store,
    store.getObjects(propertyShape, DataFactory.namedNode(`${SH}in`), null)[0],
  );
  const multivalued = isTypeSlot
    ? maxCount !== undefined
      ? maxCount > 1
      : inValues.length > 1
    : maxCount === undefined || maxCount > 1;
  const slot: LinkMlSlot = {
    slot_uri: isTypeSlot ? "rdf:type" : toCurie(path.iri, schema.prefixes),
    range: getRange(
      store,
      propertyShape,
      schema,
      enums,
      className,
      slotName,
      classNameByShapeIri,
    ),
    ...(minCount && minCount > 0 ? { required: true } : {}),
    ...(multivalued ? { multivalued: true } : {}),
    ...(description ? { description } : {}),
    ...(path.inverse
      ? {
          annotations: {
            inverse_of: { tag: "inverse_of", value: path.iri },
          },
        }
      : {}),
  };
  linkMlClass.attributes[slotName] = slot;
}

function getPath(
  store: Store,
  propertyShape: Quad_Subject,
): { iri: string; inverse: boolean } | undefined {
  const paths = store.getObjects(
    propertyShape,
    DataFactory.namedNode(`${SH}path`),
    null,
  );
  for (const path of paths) {
    if (path.termType === "NamedNode") {
      return { iri: path.value, inverse: false };
    }
    if (path.termType === "BlankNode") {
      const inversePath = store.getObjects(
        path,
        DataFactory.namedNode(`${SH}inversePath`),
        null,
      )[0];
      if (inversePath && inversePath.termType === "NamedNode") {
        return { iri: inversePath.value, inverse: true };
      }
    }
  }
  return undefined;
}

function getRange(
  store: Store,
  propertyShape: Quad_Subject,
  schema: LinkMlSchema,
  enums: Record<string, LinkMlEnum>,
  className: string,
  slotName: string,
  classNameByShapeIri: Map<string, string>,
): string {
  const datatype = store.getObjects(
    propertyShape,
    DataFactory.namedNode(`${SH}datatype`),
    null,
  )[0];
  if (datatype && datatype.termType === "NamedNode") {
    return datatypeToRange(datatype.value);
  }

  const allowedValues = getList(
    store,
    store.getObjects(propertyShape, DataFactory.namedNode(`${SH}in`), null)[0],
  ).concat(
    store.getObjects(
      propertyShape,
      DataFactory.namedNode(`${SH}hasValue`),
      null,
    ),
  );
  if (allowedValues.length > 0) {
    const enumName = `${className}${toTypeName(slotName)}Enum`;
    enums[enumName] = {
      permissible_values: Object.fromEntries(
        allowedValues.map((value) => [
          toTypeName(localName(value.value)),
          { meaning: toCurie(value.value, schema.prefixes) },
        ]),
      ),
    };
    return enumName;
  }

  const classRange = store.getObjects(
    propertyShape,
    DataFactory.namedNode(`${SH}class`),
    null,
  )[0];
  if (classRange) {
    return classOrUriRange(classRange.value, schema, classNameByShapeIri);
  }

  const nodeRange = store.getObjects(
    propertyShape,
    DataFactory.namedNode(`${SH}node`),
    null,
  )[0];
  if (nodeRange) {
    return classOrUriRange(nodeRange.value, schema, classNameByShapeIri);
  }

  const nodeKind = store.getObjects(
    propertyShape,
    DataFactory.namedNode(`${SH}nodeKind`),
    null,
  )[0];
  if (
    nodeKind &&
    [`${SH}IRI`, `${SH}BlankNode`, `${SH}BlankNodeOrIRI`].includes(
      nodeKind.value,
    )
  ) {
    return "uri";
  }

  return "string";
}

/**
 * Returns the class name of a referenced class when it is part of the schema,
 * and `uri` (an IRI valued slot) when it is not.
 */
function classOrUriRange(
  iri: string,
  schema: LinkMlSchema,
  classNameByShapeIri: Map<string, string>,
): string {
  const shapeClassName = classNameByShapeIri.get(iri);
  if (shapeClassName && schema.classes[shapeClassName]) return shapeClassName;
  const name = toTypeName(localName(iri));
  return schema.classes[name] ? name : "uri";
}

function getDescription(
  store: Store,
  subject: Quad_Subject,
): string | undefined {
  const description =
    store.getObjects(
      subject,
      DataFactory.namedNode(`${SH}description`),
      null,
    )[0] ??
    store.getObjects(subject, DataFactory.namedNode(`${RDFS}comment`), null)[0];
  return description?.value;
}

function getNumber(
  store: Store,
  subject: Quad_Subject,
  predicate: string,
): number | undefined {
  const value = store.getObjects(
    subject,
    DataFactory.namedNode(predicate),
    null,
  )[0];
  if (!value) return undefined;
  const parsed = Number.parseInt(value.value, 10);
  return Number.isNaN(parsed) ? undefined : parsed;
}

function getList(store: Store, head?: Quad_Object): Quad_Object[] {
  const items: Quad_Object[] = [];
  let current = head;
  while (
    current &&
    !(current.termType === "NamedNode" && current.value === RDF_NIL)
  ) {
    const first = store.getObjects(
      current as Quad_Subject,
      DataFactory.namedNode(RDF_FIRST),
      null,
    )[0];
    if (!first) break;
    items.push(first);
    current = store.getObjects(
      current as Quad_Subject,
      DataFactory.namedNode(RDF_REST),
      null,
    )[0];
  }
  return items;
}

function datatypeToRange(iri: string): string {
  const map: Record<string, string> = {
    [`${XSD}string`]: "string",
    [`${XSD}normalizedString`]: "string",
    [`${XSD}token`]: "string",
    [`${XSD}anyURI`]: "uri",
    [`${XSD}integer`]: "integer",
    [`${XSD}int`]: "integer",
    [`${XSD}long`]: "integer",
    [`${XSD}nonNegativeInteger`]: "integer",
    [`${XSD}decimal`]: "decimal",
    [`${XSD}float`]: "float",
    [`${XSD}double`]: "double",
    [`${XSD}boolean`]: "boolean",
    [`${XSD}date`]: "date",
    [`${XSD}dateTime`]: "datetime",
    [`${XSD}time`]: "time",
  };
  return map[iri] ?? "string";
}

function toCurie(iri: string, prefixes: Record<string, string>): string {
  let bestMatch: { prefix: string; namespace: string } | undefined;
  Object.entries(prefixes).forEach(([prefix, namespace]) => {
    if (!namespace || namespace === LINKML) return;
    if (
      iri.startsWith(namespace) &&
      (!bestMatch || namespace.length > bestMatch.namespace.length)
    ) {
      bestMatch = { prefix, namespace };
    }
  });
  if (!bestMatch) return iri;
  const local = iri.slice(bestMatch.namespace.length);
  if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(local)) return iri;
  return bestMatch.prefix === "" ? local : `${bestMatch.prefix}:${local}`;
}

function localName(iri: string): string {
  const hashIndex = iri.lastIndexOf("#");
  if (hashIndex >= 0) return iri.slice(hashIndex + 1);
  const slashIndex = iri.lastIndexOf("/");
  if (slashIndex >= 0) return iri.slice(slashIndex + 1);
  return iri;
}

function toTypeName(value: string): string {
  return value
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function toSlotName(value: string): string {
  const typeName = toTypeName(value);
  return typeName.charAt(0).toLowerCase() + typeName.slice(1);
}
