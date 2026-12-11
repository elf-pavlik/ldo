#!/usr/bin/env node

import { program } from "commander";
import { build } from "./build.js";
import { context } from "./context.js";
import { init } from "./init.js";
import { create } from "./create.js";
import { generateReadme } from "./generateReadme.js";

program
  .name("LDO-CLI")
  .description("CLI to some JavaScript string utilities")
  .version("3.0.1");

program
  .command("build")
  .description(
    "Build the SHACL shapes (or LinkML schemas) of a folder into Shape Types",
  )
  .option("-i, --input <inputPath>", "Provide the input path", "./_shapes")
  .option("-o, --output <outputPath>", "Provide the output path", "./_ldo")
  .option(
    "-l, --linkml <linkmlPath>",
    "Also write the LinkML schema of every shape to this folder",
  )
  .action(build);

program
  .command("context")
  .description("Generate a JSON-LD context from a LinkML schema")
  .requiredOption(
    "-s, --schema <schemaPath>",
    "Provide the path to the LinkML schema",
  )
  .option(
    "-o, --output <outputPath>",
    "Provide the output path (defaults to <schema>.context.json)",
  )
  .action(context);

program
  .command("init")
  .argument("[directory]", "A parent directory for ldo files")
  .description("Initializes a project for LDO.")
  .action(init);

program
  .command("create")
  .argument("<directory>", "The package's directory")
  .description("Creates a standalone package for shapes to publish to NPM.")
  .action(create);

program
  .command("generate-readme")
  .description("Create a ReadMe from the shapes and generated code.")
  .requiredOption(
    "-p, --project <projectPath>",
    "Provide the path to the root project",
    "./",
  )
  .requiredOption(
    "-s, --shapes <shapesPath>",
    "Provide the path to the shapes folder",
    "./_shapes",
  )
  .requiredOption(
    "-s, --ldo <ldoPath>",
    "Provide the path to the ldo folder",
    "./_ldo",
  )
  .action(generateReadme);

program.parse();
