import { fs, vol } from "memfs";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { build } from "../src/build.js";

const shaclShape = `
PREFIX foaf: <http://xmlns.com/foaf/0.1/>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX sh: <http://www.w3.org/ns/shacl#>
PREFIX ex: <http://example.com#>

ex:PersonShape a sh:NodeShape ;
  sh:targetClass foaf:Person ;
  sh:property [
    sh:path rdf:type ;
    sh:in ( foaf:Person ) ;
    sh:minCount 1 ;
    sh:maxCount 1 ;
  ], [
    sh:path foaf:knows ;
    sh:node ex:PersonShape ;
  ] .
`;

describe("cli build", () => {
  // set up in-memory filesystem
  beforeAll(() => {
    vi.mock("node:fs/promises", async () => {
      const memfs = await vi.importActual("memfs");
      const promises = (memfs.fs as typeof fs).promises;
      return { default: promises, ...promises };
    });
  });
  beforeEach(() => {
    vol.reset();
  });

  it("generates typings and a context from SHACL shapes", async () => {
    await fs.promises.mkdir("shapes/", { recursive: true });
    await fs.promises.writeFile("shapes/person.ttl", shaclShape);
    await expect(
      async () => await fs.promises.readdir("output/"),
    ).rejects.toThrowError();

    await build({ input: "shapes/", output: "output/" });

    const outputAfter = await fs.promises.readdir("output/");
    expect(outputAfter).toHaveLength(3);
    expect(outputAfter.sort()).toEqual([
      "person.context.ts",
      "person.shapeTypes.ts",
      "person.typings.ts",
    ]);

    const typings = await fs.promises.readFile(
      "output/person.typings.ts",
      "utf8",
    );
    expect(typings).toContain("export interface Person {");
    expect(typings).toContain(`type: { "@id": "Person" };`);
    expect(typings).toContain("knows?: LdSet<Person>;");

    const context = await fs.promises.readFile(
      "output/person.context.ts",
      "utf8",
    );
    expect(context).toContain(`"http://xmlns.com/foaf/0.1/knows"`);
    expect(context).toContain(`"@id": "@type"`);

    const shapeTypes = await fs.promises.readFile(
      "output/person.shapeTypes.ts",
      "utf8",
    );
    expect(shapeTypes).toContain(
      "export const PersonShapeType: ShapeType<Person> = {",
    );
  });

  it("handles hyphens in SHACL filenames without failing", async () => {
    await fs.promises.mkdir("shapes/", { recursive: true });
    await fs.promises.writeFile("shapes/person-profile.ttl", shaclShape);

    await build({ input: "shapes/", output: "output/" });

    const outputAfter = await fs.promises.readdir("output/");
    expect(outputAfter).toHaveLength(3);
    const context = await fs.promises.readFile(
      "output/person-profile.context.ts",
      "utf8",
    );
    expect(context).toContain("personProfileContext");
  });

  it("accepts LinkML schemas directly", async () => {
    await fs.promises.mkdir("shapes/", { recursive: true });
    await fs.promises.writeFile(
      "shapes/person.yaml",
      `
id: https://example.org/person
name: person
prefixes:
  linkml: https://w3id.org/linkml/
  foaf: http://xmlns.com/foaf/0.1/
  ex: https://example.com/
default_prefix: ex
default_range: string
imports:
  - linkml:types
classes:
  Person:
    class_uri: foaf:Person
    attributes:
      name:
        slot_uri: foaf:name
`,
    );

    await build({ input: "shapes/", output: "output/" });

    const typings = await fs.promises.readFile(
      "output/person.typings.ts",
      "utf8",
    );
    expect(typings).toContain("export interface Person {");
    expect(typings).toContain(`name?: string;`);
  });

  it("writes the intermediate LinkML schema when asked to", async () => {
    await fs.promises.mkdir("shapes/", { recursive: true });
    await fs.promises.writeFile("shapes/person.ttl", shaclShape);

    await build({ input: "shapes/", output: "output/", linkml: "linkml/" });

    const linkml = await fs.promises.readFile(
      "linkml/person.linkml.yaml",
      "utf8",
    );
    expect(linkml).toContain("classes:\n  Person:");
    expect(linkml).toContain("slot_uri: rdf:type");
    expect(linkml).toContain("range: Person");
  });
});
