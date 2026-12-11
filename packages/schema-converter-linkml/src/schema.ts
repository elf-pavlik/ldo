import { LinkML } from "@neverblink/linkml";
import { parse as parseYaml } from "yaml";
import type { ResolvedLinkMlSchema } from "./types.js";

export const RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type";

/**
 * Thrown when a LinkML schema cannot be loaded
 */
export class LinkMlLoadError extends Error {
  public readonly report: unknown;

  constructor(report: unknown) {
    super(
      `Could not load the LinkML schema:\n${JSON.stringify(report, null, 2)}`,
    );
    this.name = "LinkMlLoadError";
    this.report = report;
  }
}

/**
 * Loads a LinkML schema and returns it with all imports merged in.
 *
 * The schema is validated by the ohi LinkML SDK while loading; fatal problems
 * throw a {@link LinkMlLoadError} that contains the validation report.
 */
export function resolveLinkMlSchema(
  source: string,
  imports: Record<string, string> = {},
): ResolvedLinkMlSchema {
  const { view, report } = LinkML.loadFromString(source, imports);
  if (!view) throw new LinkMlLoadError(report);
  // `linkml()` returns the schema with its imports merged in, which is what the
  // generators below need. The SDK hands it back as YAML.
  return parseYaml(view.linkml({})) as ResolvedLinkMlSchema;
}
