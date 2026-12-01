import {
  transpile,
  type MockSchemaType,
  type TranspiledSchema,
} from "@mock-api-builder/schema";

export interface Preview {
  data: TranspiledSchema;
  error: string | null;
}

/**
 * Message for a failed transpile. `transpile` throws `MockSchemaValidationError`
 * (bad `$fake` directive) or `MockGenerationError` (faker rejected the options),
 * both `Error`s carrying a clear message; the fallback guards anything else.
 */
export const toExampleError = (caught: unknown): string =>
  caught instanceof Error
    ? caught.message
    : "Could not generate an example response.";

/**
 * Transpiles for the preview without letting a bad schema crash the editor: on
 * failure the last good preview is kept and the error surfaced inline, so the
 * user can see and fix the problem while they type.
 */
export const safeTranspile = (
  schema: MockSchemaType,
  previous: TranspiledSchema,
): Preview => {
  try {
    return { data: transpile(schema), error: null };
  } catch (caught) {
    return { data: previous, error: toExampleError(caught) };
  }
};
