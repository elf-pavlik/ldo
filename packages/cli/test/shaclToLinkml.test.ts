import { describe, expect, it } from "vitest";
import { Parser, Store } from "n3";
import { parse as parseYaml } from "yaml";
import {
  shaclToLinkml,
  storeContainsShacl,
} from "../src/util/shaclToLinkml.js";

const shapes = `
PREFIX acl: <http://www.w3.org/ns/auth/acl#>
PREFIX foaf: <http://xmlns.com/foaf/0.1/>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX sh: <http://www.w3.org/ns/shacl#>
PREFIX ex: <https://example.com/>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

ex:PersonShape a sh:NodeShape ;
  sh:targetClass foaf:Person ;
  rdfs:comment "A person" ;
  sh:property [
    sh:path rdf:type ;
    sh:hasValue foaf:Person ;
    sh:minCount 1 ;
    sh:description "Defines the node as a Person" ;
  ], [
    sh:path foaf:name ;
    sh:datatype xsd:string ;
    sh:minCount 1 ;
    sh:maxCount 1 ;
  ], [
    sh:path foaf:age ;
    sh:datatype xsd:integer ;
    sh:maxCount 1 ;
  ], [
    sh:path foaf:knows ;
    sh:node ex:PersonShape ;
  ], [
    sh:path foaf:homepage ;
    sh:nodeKind sh:IRI ;
    sh:maxCount 1 ;
  ], [
    sh:path acl:mode ;
    sh:in ( acl:Read acl:Write ) ;
  ], [
    sh:path [ sh:inversePath foaf:knows ] ;
    sh:maxCount 1 ;
  ] .
`;

function buildStore() {
  return new Store(new Parser().parse(shapes));
}

describe("shaclToLinkml", () => {
  it("detects SHACL shapes", () => {
    expect(storeContainsShacl(buildStore())).toBe(true);
    expect(
      storeContainsShacl(new Store(new Parser().parse("<a> <b> <c> ."))),
    ).toBe(false);
  });

  it("converts node shapes and property shapes into LinkML", () => {
    const linkml = parseYaml(
      shaclToLinkml(buildStore(), {
        ex: "https://example.com/",
        foaf: "http://xmlns.com/foaf/0.1/",
        acl: "http://www.w3.org/ns/auth/acl#",
        rdfs: "http://www.w3.org/2000/01/rdf-schema#",
        xsd: "http://www.w3.org/2001/XMLSchema#",
      }),
    );

    expect(linkml.classes.PersonShape.class_uri).toBe("foaf:Person");
    expect(linkml.classes.PersonShape.description).toBe("A person");
    const attributes = linkml.classes.PersonShape.attributes;

    // rdf:type becomes the "type" slot and is required and single valued
    expect(attributes.type).toEqual({
      slot_uri: "rdf:type",
      range: "PersonShapeTypeEnum",
      required: true,
      description: "Defines the node as a Person",
    });
    expect(linkml.enums.PersonShapeTypeEnum.permissible_values).toEqual({
      Person: { meaning: "foaf:Person" },
    });

    // datatypes are mapped to LinkML ranges
    expect(attributes.name).toMatchObject({
      slot_uri: "foaf:name",
      range: "string",
      required: true,
    });
    expect(attributes.age.range).toBe("integer");

    // sh:node references become class ranges, multivalued by default
    expect(attributes.knows).toMatchObject({
      range: "PersonShape",
      multivalued: true,
    });

    // sh:nodeKind sh:IRI becomes a uri range
    expect(attributes.homepage).toMatchObject({ range: "uri" });

    // sh:in becomes an enum of IRIs
    expect(linkml.enums.PersonShapeModeEnum.permissible_values).toEqual({
      Read: { meaning: "acl:Read" },
      Write: { meaning: "acl:Write" },
    });

    // inverse paths cannot be expressed in LinkML and are annotated instead
    expect(attributes.isKnows).toMatchObject({
      range: "string",
      annotations: {
        inverse_of: {
          tag: "inverse_of",
          value: "http://xmlns.com/foaf/0.1/knows",
        },
      },
    });
  });
});
