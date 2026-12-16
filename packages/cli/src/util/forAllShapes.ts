import fs from "node:fs/promises";
import path from "path";
import { pathToFileURL } from "node:url";
import { LinkML } from "@neverblink/linkml";
import { DataFactory, Writer } from "n3";
import { parse as parseRdf } from "rdf-dereference-store";

const LINKML_EXTENSIONS = [".yaml", ".yml"];
const SH = "http://www.w3.org/ns/shacl#";
const RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type";

export type ShapeCallback = (
  fileName: string,
  linkmlSource: string,
  imports: Record<string, string>,
) => Promise<void>;

/**
 * Calls `callback` with the LinkML source of every schema in `shapePath`.
 *
 * Two kinds of files are supported:
 *
 * - LinkML schemas (`.yaml`, `.yml`), used as they are. The other schemas in the
 * folder are made available to them through LinkML `imports`.
 * - SHACL shapes in any RDF serialization supported by `rdf-dereference-store`
 * (`.ttl`, `.jsonld`, `.nt`, ...). They are imported into LinkML with the ohi
 * LinkML SDK (`LinkML.loadFromShacl`).
 *
 * Files that contain neither a LinkML schema nor a SHACL shape are ignored.
 */
export async function forAllShapes(
  shapePath: string,
  callback: ShapeCallback,
): Promise<void> {
  const shapeDir = await fs.readdir(shapePath, {
    withFileTypes: true,
  });
  const files = shapeDir.filter((file) => file.isFile());

  // LinkML schemas are used as they are, so make every schema of the folder
  // importable by the others.
  const imports: Record<string, string> = {};
  await Promise.all(
    files
      .filter((file) => isLinkMlFile(file.name))
      .map(async (file) => {
        const source = await fs.readFile(
          path.join(shapePath, file.name),
          "utf8",
        );
        imports[path.parse(file.name).name] = source;
        imports[file.name] = source;
      }),
  );

  await Promise.all(
    files.map(async (file) => {
      const fileName = path.parse(file.name).name;
      if (isLinkMlFile(file.name)) {
        await callback(fileName, imports[fileName], imports);
        return;
      }

      const contentType = contentTypeForExtension(
        path.extname(file.name).toLowerCase(),
      );
      if (!contentType) return;
      let storeResponse: Awaited<ReturnType<typeof parseRdf>>;
      try {
        const filePath = path.join(shapePath, file.name);
        const data = await fs.readFile(filePath, "utf8");
        storeResponse = await parseRdf(data, {
          contentType,
          baseIRI: pathToFileURL(filePath).href,
        });
      } catch (e) {
        // Not an RDF document
        return;
      }
      if (!storeContainsShacl(storeResponse.store)) return;
      const shacl = await storeToTurtle(
        storeResponse.store,
        storeResponse.prefixes,
      );
      const linkml = shaclToLinkml(shacl, fileName);
      if (linkml) await callback(fileName, linkml, imports);
    }),
  );
}

function shaclToLinkml(shacl: string, fileName: string): string | undefined {
  const { view, report, notImported } = LinkML.loadFromShacl(shacl, {
    input_format: "ttl",
  });
  if (!view) {
    console.error(
      `Could not import SHACL shapes from ${fileName}:`,
      JSON.stringify(report, null, 2),
    );
    return undefined;
  }
  if (notImported?.warnings.length) {
    console.warn(
      `Some SHACL in ${fileName} could not be imported:\n${notImported.warnings
        .map((warning) => `  - ${warning}`)
        .join("\n")}`,
    );
  }
  return view.serialize();
}

function storeContainsShacl(
  store: Awaited<ReturnType<typeof parseRdf>>["store"],
): boolean {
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

function storeToTurtle(
  store: Awaited<ReturnType<typeof parseRdf>>["store"],
  prefixes: Record<string, string>,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new Writer({ prefixes });
    writer.addQuads(store.getQuads(null, null, null, null));
    writer.end((error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
  });
}

function isLinkMlFile(fileName: string): boolean {
  return LINKML_EXTENSIONS.includes(path.extname(fileName).toLowerCase());
}

const contentTypes: Record<string, string> = {
  ".ttl": "text/turtle",
  ".nt": "application/n-triples",
  ".n3": "text/n3",
  ".nq": "application/n-quads",
  ".trig": "application/trig",
  ".jsonld": "application/ld+json",
  ".json": "application/ld+json",
  ".rdf": "application/rdf+xml",
  ".xml": "application/rdf+xml",
};

function contentTypeForExtension(extension: string): string | undefined {
  return contentTypes[extension];
}
