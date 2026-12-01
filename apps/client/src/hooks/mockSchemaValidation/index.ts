import { MockJsonSchema } from "@mock-api-builder/schema";
import { useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";

// The Monaco model path the response-schema editor uses. Set as the editor's
// `path` and as the schema's `fileMatch` so validation binds to this one model
// and leaves any other JSON editor untouched.
export const RESPONSE_SCHEMA_PATH = "response-schema.json";

const SCHEMA_URI = "inmemory://mock-api-builder/response-schema.json";

// Monaco's JSON language API. The Monaco types derived via @monaco-editor/react
// expose `languages.json` only as a deprecated stub, so reach the real runtime
// API (which exists) through this minimal shape.
interface JsonLanguageDefaults {
  setDiagnosticsOptions: (options: {
    validate?: boolean;
    enableSchemaRequest?: boolean;
    schemas?: { uri: string; fileMatch?: string[]; schema?: unknown }[];
  }) => void;
}

/**
 * Registers {@link MockJsonSchema} with Monaco's JSON language service so the
 * response-schema editor validates faker directives inline (surfaced through
 * the editor's error Alert) and completes option keys inside `options`. Scoped
 * to {@link RESPONSE_SCHEMA_PATH} via `fileMatch`.
 */
export const useMockSchemaValidation = () => {
  const monaco = useMonaco();

  useEffect(() => {
    if (!monaco) return;

    const { jsonDefaults } = (
      monaco.languages as unknown as {
        json: { jsonDefaults: JsonLanguageDefaults };
      }
    ).json;

    jsonDefaults.setDiagnosticsOptions({
      validate: true,
      // The schema is bundled, so never fetch one over the network.
      enableSchemaRequest: false,
      schemas: [
        {
          uri: SCHEMA_URI,
          fileMatch: [RESPONSE_SCHEMA_PATH],
          schema: MockJsonSchema,
        },
      ],
    });
  }, [monaco]);
};
