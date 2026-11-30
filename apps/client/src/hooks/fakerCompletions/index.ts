import {
  DynamicFakerTypes,
  FakerFlatSchema,
  MockJsonSchema,
  type DynamicFakerType,
  type FlatFakerType,
} from "@mock-api-builder/schema";
import { useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";
import { describeFakerType } from "../../config/fakerDescriptions";

// Any faker type string ("fake.*"), flat or dynamic.
type FakerType = DynamicFakerType["$fake"] | FlatFakerType;

// The types that accept options (i.e. have a dynamic `{ $fake, options }` form).
const OPTION_BEARING = new Set<string>(DynamicFakerTypes);

// The types whose `options` is a keyed object (vs a bare value/union like a
// count or an enum). Only these get the `{ }` object body in the snippet so the
// cursor lands inside, ready for the schema's option-key completions; the rest
// take a bare value placeholder (an empty `{}` would be invalid for them).
const OBJECT_OPTION_TYPES = new Set<string>(
  (
    MockJsonSchema as unknown as {
      definitions: {
        directive: {
          oneOf: {
            properties: {
              $fake: { const: string };
              options: { type?: string; properties?: Record<string, unknown> };
            };
          }[];
        };
      };
    }
  ).definitions.directive.oneOf
    .filter(
      (branch) =>
        branch.properties.options?.type === "object" &&
        branch.properties.options.properties !== undefined,
    )
    .map((branch) => branch.properties.$fake.const),
);

// How a suggestion inserts: "flat" drops the bare faker string; "dynamic" drops
// the `{ $fake, options }` object so per-call options can be configured.
type CompletionForm = "flat" | "dynamic";

interface FakerCompletion {
  type: FakerType;
  description: string;
  form: CompletionForm;
  // Only meaningful for the flat form: whether an object (options) form exists.
  hasOptions: boolean;
}

// The full candidate list, built once: a flat string suggestion for every flat
// type, plus an object-form suggestion for every option-bearing type (including
// the dynamic-only ones, which have no flat string form at all).
const CANDIDATES: FakerCompletion[] = [
  ...FakerFlatSchema.options.map((type): FakerCompletion => ({
    type,
    description: describeFakerType(type),
    form: "flat",
    hasOptions: OPTION_BEARING.has(type),
  })),
  ...DynamicFakerTypes.map((type): FakerCompletion => ({
    type,
    description: describeFakerType(type),
    form: "dynamic",
    hasOptions: true,
  })),
];

/**
 * Given the current line's text up to the cursor, returns the faker-type
 * completions to offer and the already-typed text they should replace, or null
 * when the cursor is not inside a string value that is (heading toward) a faker
 * type. Each matching type yields a flat string suggestion, and every
 * option-bearing type additionally yields an object-form (`{ $fake, options }`)
 * suggestion.
 *
 * The gate matches a value that is a prefix of "fake" ("f", "fa", …) or already
 * past it ("fake", "fake.person", …). Returning items from the very first
 * character is deliberate — see the note in the provider — yet still keeps the
 * suggestions out of ordinary strings, which rarely begin with "f". It does not
 * distinguish keys from values, so a key typed as "fake…" sees them.
 */
export const getFakerCompletions = (
  lineUpToCursor: string,
): { typed: string; items: FakerCompletion[] } | null => {
  // The still-unclosed string the cursor sits in, and its content so far.
  const openString = /"([^"\\]*)$/.exec(lineUpToCursor);
  if (!openString) return null;

  const typed = openString[1];
  // Engage as soon as the value heads toward a faker type ("f", "fa", …) and
  // stay engaged once past it ("fake", "fake.person", …). Returning items from
  // the first character keeps this provider in Monaco's active suggest session
  // so it keeps filtering as the value is typed; a provider that stays empty
  // until "fake" is complete gets dropped from the session and is never
  // re-queried (only a trigger character such as "." revives it) — which is why
  // suggestions never appeared while adding a new value.
  if (typed.length === 0) return null;
  if (!"fake".startsWith(typed) && !typed.startsWith("fake")) return null;

  const items = CANDIDATES.filter((candidate) =>
    candidate.type.startsWith(typed),
  );
  return { typed, items };
};

/**
 * Registers a Monaco completion provider that suggests the project's faker
 * types (each with a description of the data it returns) while editing a JSON
 * string value. Option-bearing types also offer an object-form suggestion that
 * scaffolds `{ "$fake": …, "options": {} }`. Suggestions only: unrecognised
 * strings are never flagged.
 */
export const useFakerCompletions = () => {
  const monaco = useMonaco();

  useEffect(() => {
    if (!monaco) return;

    const provider = monaco.languages.registerCompletionItemProvider("json", {
      triggerCharacters: ['"', "."],
      provideCompletionItems: (model, position) => {
        const lineUpToCursor = model.getValueInRange({
          startLineNumber: position.lineNumber,
          startColumn: 1,
          endLineNumber: position.lineNumber,
          endColumn: position.column,
        });

        const completion = getFakerCompletions(lineUpToCursor);
        // Stay `incomplete` even with nothing to offer so Monaco keeps this
        // provider in the suggest session and asks again on the next keystroke
        // (see the populated result below for why re-querying matters).
        if (!completion) return { suggestions: [], incomplete: true };

        const { typed, items } = completion;

        // The flat form replaces just the typed value inside the string.
        const valueRange = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: position.column - typed.length,
          endColumn: position.column,
        };

        // The object form must also replace the surrounding quotes: extend the
        // range back over the opening quote, and forward over a closing quote if
        // one immediately follows the cursor, so the string value becomes an
        // object rather than leaving stray quotes behind.
        const line = model.getLineContent(position.lineNumber);
        const closesString = line[position.column - 1] === '"';
        const objectRange = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: position.column - typed.length - 1,
          endColumn: closesString ? position.column + 1 : position.column,
        };

        return {
          // `incomplete` re-queries this provider on every keystroke instead of
          // letting Monaco cache one list and filter it itself. That keeps the
          // ranges in step with the growing value — essential once a "." is
          // typed — so accepting a suggestion replaces the whole faker path.
          incomplete: true,
          suggestions: items.map((item) =>
            item.form === "dynamic"
              ? {
                  label: `${item.type} { … }`,
                  kind: monaco.languages.CompletionItemKind.Snippet,
                  // `\$fake` escapes the snippet's `$`. Object-option types get
                  // `{ $0 }` so the cursor lands inside, ready for the schema's
                  // option-key completions; value/union-option types get a bare
                  // `$0` placeholder (an empty `{}` would fail validation).
                  insertText: `{ "\\$fake": "${item.type}", "options": ${
                    OBJECT_OPTION_TYPES.has(item.type) ? "{ $0 }" : "$0"
                  } }`,
                  insertTextRules:
                    monaco.languages.CompletionItemInsertTextRule
                      .InsertAsSnippet,
                  filterText: item.type,
                  detail: "Faker type · with options",
                  documentation: {
                    value: `${item.description}\n\nInserts the object form so you can pass per-call options.`,
                  },
                  range: objectRange,
                }
              : {
                  label: item.type,
                  kind: monaco.languages.CompletionItemKind.Value,
                  insertText: item.type,
                  filterText: item.type,
                  detail: item.hasOptions
                    ? "Faker type · supports options"
                    : "Faker type",
                  documentation: {
                    value: item.hasOptions
                      ? `${item.description}\n\nSupports options — pick the \`${item.type} { … }\` suggestion to configure them.`
                      : item.description,
                  },
                  range: valueRange,
                },
          ),
        };
      },
    });

    return () => provider.dispose();
  }, [monaco]);
};
