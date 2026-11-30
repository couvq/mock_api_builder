import { z } from "zod";

/**
 * Thrown when a mock schema fails validation — most importantly a malformed
 * dynamic `$fake` directive (unknown type, typo'd or missing option), but also
 * any value that isn't a valid `MockSchemaValue`. Carries the Zod issues (each
 * with a `path` and `message`) so callers can surface precise, per-field
 * errors. This represents *bad input*: the API maps it to a 4xx and the editor
 * renders it inline.
 */
export class MockSchemaValidationError extends Error {
  readonly issues: z.ZodError["issues"];

  constructor(error: z.ZodError) {
    super(z.prettifyError(error));
    this.name = "MockSchemaValidationError";
    this.issues = error.issues;
  }
}

/**
 * Thrown when a value is valid per the schema but faker rejects it at
 * generation time (e.g. `fake.number.int` with `min` greater than `max`). This
 * represents an *internal fault* rather than bad input, so the API maps it to a
 * 500. The underlying faker error is attached as `cause`.
 */
export class MockGenerationError extends Error {
  readonly fakeType: string;

  constructor(fakeType: string, cause: unknown) {
    super(`Failed to generate a mock value for "${fakeType}"`, { cause });
    this.name = "MockGenerationError";
    this.fakeType = fakeType;
  }
}
