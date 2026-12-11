import { LinkML } from "@neverblink/linkml";
import type { LdoJsonldContext } from "@ldo/ldo";
import { generateContext } from "./context.js";
import { LinkMlLoadError, resolveLinkMlSchema } from "./schema.js";
import { generateTypings } from "./typings.js";
import type { LinkMlConversion } from "./types.js";

export { LinkMlLoadError, resolveLinkMlSchema } from "./schema.js";
export { generateTypings } from "./typings.js";
export { generateContext } from "./context.js";
export { rangeToTsType } from "./ranges.js";
export { expandIri, getClassUri, getSlotUri, localName } from "./util.js";
export type {
  LinkMlClassDefinition,
  LinkMlConversion,
  LinkMlEnumDefinition,
  LinkMlSlotDefinition,
  LinkMlTypeDefinition,
  LinkMlTyping,
  LinkMlTypingReturn,
  ResolvedLinkMlSchema,
} from "./types.js";

/**
 * Converts a LinkML schema into LDO TypeScript typings and the JSON-LD context
 * that belongs to them.
 *
 * ```ts
 * const [typings, context] = linkmlToTyping(linkMlSource);
 * ```
 *
 * @param source - The LinkML schema, in YAML
 * @param imports - Any schema imported via LinkML's `imports`, as
 * `{ importName: yamlSource }`. The `linkml:types` import ships with the SDK
 * and does not need to be provided.
 */
export function linkmlToTyping(
  source: string,
  imports: Record<string, string> = {},
): LinkMlConversion {
  const { view, report } = LinkML.loadFromString(source, imports);
  if (!view) throw new LinkMlLoadError(report);
  const schema = resolveLinkMlSchema(source, imports);
  return [
    generateTypings(schema),
    generateContext(schema, view.jsonldContext()),
  ];
}

/**
 * Generates a JSON-LD context from a LinkML schema.
 *
 * This is the same context that is generated as part of {@link linkmlToTyping},
 * exposed on its own for projects that only need the context (for example to
 * use it with a plain JSON-LD library).
 *
 * @param source - The LinkML schema, in YAML
 * @param imports - Any schema imported via LinkML's `imports`
 */
export function linkmlToJsonLdContext(
  source: string,
  imports: Record<string, string> = {},
): LdoJsonldContext {
  const { view, report } = LinkML.loadFromString(source, imports);
  if (!view) throw new LinkMlLoadError(report);
  const schema = resolveLinkMlSchema(source, imports);
  return generateContext(schema, view.jsonldContext());
}
