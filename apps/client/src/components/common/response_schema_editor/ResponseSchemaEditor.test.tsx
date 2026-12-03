import { fireEvent, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event/dist/cjs/setup/index.js";
import ResponseSchemaEditor from ".";
import { toExampleError } from "./preview";
import renderWithProviders from "../../../test/renderWithProviders";

// Monaco does not render in jsdom; stand it in with a controlled <textarea>
// (same stand-in the SchemaEditor suite uses).
vi.mock("@monaco-editor/react", () => ({
  useMonaco: () => null,
  default: ({
    value,
    onChange,
    options,
  }: {
    value?: string;
    onChange?: (value: string | undefined) => void;
    options?: { ariaLabel?: string };
  }) => (
    <textarea
      aria-label={options?.ariaLabel}
      value={value}
      onChange={(event) => onChange?.(event.target.value)}
    />
  ),
}));

const user = userEvent.setup();

describe("ResponseSchemaEditor", () => {
  it("renders an example response for a valid schema and regenerates", async () => {
    renderWithProviders(
      <ResponseSchemaEditor value={{ greeting: "hello" }} onChange={vi.fn()} />,
    );

    const example = screen.getByRole("region", { name: /example response/i });
    // The schema has no faker tokens, so the preview mirrors the schema.
    expect(within(example).getByText("greeting")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /regenerate/i }));
    expect(within(example).getByText("greeting")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("surfaces an inline error when the schema fails to transpile", async () => {
    renderWithProviders(
      <ResponseSchemaEditor value={{ greeting: "hello" }} onChange={vi.fn()} />,
    );

    await user.click(screen.getByRole("button", { name: /edit json/i }));
    const jsonEditor = await screen.findByRole("textbox", {
      name: /responseSchemaEditor/i,
    });
    // A $fake directive with an unknown type -> MockSchemaValidationError.
    fireEvent.change(jsonEditor, {
      target: { value: '{ "$fake": "fake.not.real", "options": {} }' },
    });

    expect(await screen.findByRole("alert")).toBeInTheDocument();
  });
});

describe("toExampleError", () => {
  it("returns the message of an Error", () => {
    expect(toExampleError(new Error("bad options"))).toBe("bad options");
  });

  it("falls back for a non-Error value", () => {
    expect(toExampleError("boom")).toBe(
      "Could not generate an example response.",
    );
  });
});
