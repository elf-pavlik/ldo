import { describe, expect, it } from "vitest";
import { linkmlToJsonLdContext, linkmlToTyping } from "../src/index.js";

const schema = `
id: https://example.org/person
name: person
prefixes:
  linkml: https://w3id.org/linkml/
  foaf: http://xmlns.com/foaf/0.1/
  ex: https://example.org/
  xsd: http://www.w3.org/2001/XMLSchema#
default_prefix: ex
default_range: string
imports:
  - linkml:types
classes:
  Person:
    class_uri: foaf:Person
    description: A person
    attributes:
      type:
        slot_uri: rdf:type
        range: PersonType
        required: true
        multivalued: true
      name:
        slot_uri: foaf:name
        description: The name of the person
        required: true
      age:
        slot_uri: foaf:age
        range: integer
      homepage:
        slot_uri: foaf:homepage
        range: uri
      knows:
        slot_uri: foaf:knows
        range: Person
        multivalued: true
      nickname:
        slot_uri: foaf:nick
        multivalued: true
enums:
  PersonType:
    permissible_values:
      Person:
        meaning: foaf:Person
`;

describe("linkmlToTyping", () => {
  it("generates typings for every class", () => {
    const [{ typings, typingsString }] = linkmlToTyping(schema);
    expect(typings).toHaveLength(1);
    expect(typings[0].name).toBe("Person");
    expect(typingsString).toContain(
      `import type { LdSet, LdoJsonldContext } from "@ldo/ldo";`,
    );
  });

  it("maps linkml ranges to the LDO typings", () => {
    const [{ typings }] = linkmlToTyping(schema);
    const person = typings[0].typingString;
    expect(person).toContain(`"@id"?: string;`);
    expect(person).toContain(`"@context"?: LdoJsonldContext;`);
    // rdf:type values are node references using the enum value names
    expect(person).toContain(`type: LdSet<{ "@id": "Person" }>;`);
    // required string
    expect(person).toContain(`name: string;`);
    // integer
    expect(person).toContain(`age?: number;`);
    // IRI valued property
    expect(person).toContain(`homepage?: { "@id": string };`);
    // class references are embedded interfaces
    expect(person).toContain(`knows?: LdSet<Person>;`);
    // multivalued literals are wrapped in LdSet
    expect(person).toContain(`nickname?: LdSet<string>;`);
    // descriptions become doc comments
    expect(person).toContain(`* The name of the person`);
  });

  it("generates a context that LDO can consume", () => {
    const context = linkmlToJsonLdContext(schema);
    expect(context.type).toEqual({ "@id": "@type" });
    expect(context.Person).toEqual({
      "@id": "http://xmlns.com/foaf/0.1/Person",
      "@context": { type: { "@id": "@type" } },
    });
    // IRIs are expanded, never CURIEs
    expect(context.name).toBe("http://xmlns.com/foaf/0.1/name");
    expect(context.knows).toEqual({
      "@id": "http://xmlns.com/foaf/0.1/knows",
      "@container": "@set",
    });
    expect(context.PersonType).toBeUndefined();
  });

  it("throws a readable error for an invalid schema", () => {
    expect(() => linkmlToTyping("classes: [")).toThrowError();
  });
});
