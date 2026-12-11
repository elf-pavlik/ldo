import fs from "node:fs/promises";
import path from "node:path";
import { linkmlToJsonLdContext } from "@ldo/schema-converter-linkml";
import loading from "loading-cli";

interface ContextOptions {
  schema: string;
  output?: string;
}

/**
 * Generates a JSON-LD context from a LinkML schema.
 *
 * ```bash
 * ldo context --schema ./_shapes/person.linkml.yaml --output ./person.context.json
 * ```
 */
export async function context(options: ContextOptions): Promise<void> {
  const load = loading("Generating JSON-LD context");
  load.start();
  const schemaPath = path.resolve(options.schema);
  const source = await fs.readFile(schemaPath, "utf8");
  const imports = await readSiblingSchemas(path.dirname(schemaPath));
  const jsonLdContext = linkmlToJsonLdContext(source, imports);
  const outputPath =
    options.output ??
    path.join(
      path.dirname(schemaPath),
      `${path.parse(schemaPath).name.replace(/\.linkml$/, "")}.context.json`,
    );
  await fs.writeFile(outputPath, JSON.stringify(jsonLdContext, null, 2));
  load.stop();
  console.log(`Wrote JSON-LD context to ${outputPath}`);
}

/**
 * Reads the LinkML schemas next to the given one, so that `imports` between
 * them resolve.
 */
async function readSiblingSchemas(
  directory: string,
): Promise<Record<string, string>> {
  const files = await fs.readdir(directory, { withFileTypes: true });
  const imports: Record<string, string> = {};
  await Promise.all(
    files
      .filter(
        (file) =>
          file.isFile() && [".yaml", ".yml"].includes(path.extname(file.name)),
      )
      .map(async (file) => {
        const source = await fs.readFile(
          path.join(directory, file.name),
          "utf8",
        );
        imports[path.parse(file.name).name] = source;
        imports[file.name] = source;
      }),
  );
  return imports;
}
