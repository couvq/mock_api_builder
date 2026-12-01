import { renderHook } from "@testing-library/react";
import { useMonaco } from "@monaco-editor/react";
import { MockJsonSchema } from "@mock-api-builder/schema";
import { RESPONSE_SCHEMA_PATH, useMockSchemaValidation } from ".";

vi.mock("@monaco-editor/react", () => ({
  useMonaco: vi.fn(),
}));

describe("useMockSchemaValidation", () => {
  let setDiagnosticsOptions: ReturnType<typeof vi.fn>;
  let monacoStub: NonNullable<ReturnType<typeof useMonaco>>;

  beforeEach(() => {
    setDiagnosticsOptions = vi.fn();
    monacoStub = {
      languages: { json: { jsonDefaults: { setDiagnosticsOptions } } },
    } as unknown as NonNullable<ReturnType<typeof useMonaco>>;
  });

  it("does nothing until the monaco instance is ready", () => {
    vi.mocked(useMonaco).mockReturnValue(null);
    renderHook(() => useMockSchemaValidation());
    expect(setDiagnosticsOptions).not.toHaveBeenCalled();
  });

  it("registers MockJsonSchema scoped to the response-schema model", () => {
    vi.mocked(useMonaco).mockReturnValue(monacoStub);

    renderHook(() => useMockSchemaValidation());

    expect(setDiagnosticsOptions).toHaveBeenCalledWith(
      expect.objectContaining({
        validate: true,
        schemas: [
          expect.objectContaining({
            fileMatch: [RESPONSE_SCHEMA_PATH],
            schema: MockJsonSchema,
          }),
        ],
      }),
    );
  });
});
