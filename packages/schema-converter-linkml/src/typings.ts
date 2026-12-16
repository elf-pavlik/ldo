import type {
  LinkMlClassDefinition,
  LinkMlTyping,
  LinkMlTypingReturn,
  ResolvedLinkMlSchema,
} from "./types.js";
import { slotValueType } from "./ranges.js";
import { getClassSlots } from "./util.js";

/**
 * Generates the LDO TypeScript typings for every class of a LinkML schema
 */
export function generateTypings(
  schema: ResolvedLinkMlSchema,
): LinkMlTypingReturn {
  const typings: LinkMlTyping[] = Object.entries(schema.classes ?? {})
    .filter(([, classDef]) => classDef.class_uri !== "linkml:Any")
    .map(([className, classDef]) => ({
      name: className,
      typingString: generateInterface(schema, className, classDef),
    }));
  const typingsString = [
    `import type { LdSet, LdoJsonldContext } from "@ldo/ldo";`,
    "",
    ...typings.map((typing) => `export ${typing.typingString}`),
  ].join("\n");
  return { typingsString, typings };
}

function generateInterface(
  schema: ResolvedLinkMlSchema,
  className: string,
  classDef: LinkMlClassDefinition,
): string {
  const members: string[] = [
    `  "@id"?: string;`,
    `  "@context"?: LdoJsonldContext;`,
  ];
  getClassSlots(schema, classDef).forEach(([slotName, slot]) => {
    const description = slot.description
      ? `  /**\n${formatDescription(slot.description, "   ")}\n   */\n`
      : "";
    const optional = slot.required ? "" : "?";
    const valueType = slotValueType(schema, slotName, slot);
    const type = slot.multivalued ? `LdSet<${valueType}>` : valueType;
    members.push(
      `${description}  ${formatSlotName(slotName)}${optional}: ${type};`,
    );
  });
  return `interface ${className} {\n${members.join("\n")}\n}`;
}

function formatSlotName(slotName: string): string {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(slotName)
    ? slotName
    : JSON.stringify(slotName);
}

function formatDescription(description: string, indent: string): string {
  return description
    .split("\n")
    .map((line) => `${indent}* ${line}`.trimEnd())
    .join("\n");
}
