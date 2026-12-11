import fs from "node:fs/promises";
import path from "path";
import { linkmlToTyping } from "@ldo/schema-converter-linkml";
import toCamelCase from "camelcase";
import { renderFile } from "ejs";
import prettier from "prettier";
import loading from "loading-cli";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { forAllShapes } from "./util/forAllShapes.js";
import { getShapeTypeName } from "./util/getShapeTypeName.js";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const __dirname = dirname(fileURLToPath(import.meta.url));

interface BuildOptions {
  input: string;
  output: string;
  /**
   * When provided, the intermediate LinkML schema of every shape is written to
   * this folder
   */
  linkml?: string;
}

async function exists(filename: string) {
  try {
    await fs.stat(filename);
    return true;
  } catch (e) {
    if (e instanceof Error && (e as NodeJS.ErrnoException).code === "ENOENT")
      return false;

    throw e;
  }
}

export async function build(options: BuildOptions) {
  const load = loading("Preparing Environment");
  load.start();
  // Prepare new folder by clearing/and/or creating it
  if (await exists(options.output)) {
    await fs.rm(options.output, { recursive: true });
  }
  await fs.mkdir(options.output);
  if (options.linkml) {
    if (await exists(options.linkml)) {
      await fs.rm(options.linkml, { recursive: true });
    }
    await fs.mkdir(options.linkml);
  }

  load.text = "Generating LDO Documents";
  await forAllShapes(options.input, async (fileName, linkml, imports) => {
    // Convert the LinkML schema into LDO typings and a JSON-LD context
    let typings: ReturnType<typeof linkmlToTyping>[0];
    let context: ReturnType<typeof linkmlToTyping>[1];
    try {
      [typings, context] = linkmlToTyping(linkml, imports);
    } catch (err) {
      const errMessage =
        err instanceof Error
          ? err.message
          : typeof err === "string"
          ? err
          : "Unknown Error";
      console.error(`Error processing ${fileName}: ${errMessage}`);
      return;
    }

    const shapeName = toCamelCase(fileName);

    if (options.linkml) {
      await fs.writeFile(
        path.join(options.linkml, `${fileName}.linkml.yaml`),
        linkml,
      );
    }

    await Promise.all(
      ["context", "shapeTypes", "typings"].map(async (templateName) => {
        const finalContent = await renderFile(
          path.join(__dirname, "./templates", `${templateName}.ejs`),
          {
            typings: typings.typings,
            fileName,
            shapeName,
            getShapeTypeName,
            context: JSON.stringify(context, null, 2),
          },
        );
        // Save conversion to document
        const outputPath = path.join(
          options.output,
          `${fileName}.${templateName}.ts`,
        );
        const prettierConfig = await prettier.resolveConfig(outputPath);
        await fs.writeFile(
          outputPath,
          await prettier.format(finalContent, {
            ...prettierConfig,
            parser: "typescript",
          }),
        );
      }),
    );
  });

  load.stop();
}
