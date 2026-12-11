import fs from "node:fs/promises";
import path from "path";
import { pathToFileURL } from "node:url";
import { parse as parseRdf } from "rdf-dereference-store";
import { shaclToLinkml, storeContainsShacl } from "./shaclToLinkml.js";

const LINKML_EXTENSIONS = [".yaml", ".yml"];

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
 * (`.ttl`, `.jsonld`, `.nt`, ...). They are converted to LinkML first.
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
      await callback(
        fileName,
        shaclToLinkml(storeResponse.store, storeResponse.prefixes, {
          name: fileName,
        }),
        imports,
      );
    }),
  );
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
