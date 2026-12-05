import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import GlobalErrorBoundary from ".";
import renderWithProviders from "../../test/renderWithProviders";

const user = userEvent.setup();

// A child that throws on render, to trip the boundary.
const Boom = ({ error }: { error: Error }) => {
  throw error;
};

describe("GlobalErrorBoundary", () => {
  beforeEach(() => {
    // React logs caught render errors to the console; silence it for the test.
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("renders its children when nothing throws", () => {
    renderWithProviders(
      <GlobalErrorBoundary>
        <p>all good</p>
      </GlobalErrorBoundary>,
    );

    expect(screen.getByText("all good")).toBeInTheDocument();
  });

  it("shows a generic fallback when a child throws", () => {
    renderWithProviders(
      <GlobalErrorBoundary>
        <Boom error={new Error("kaboom")} />
      </GlobalErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Something went wrong");
  });

  it("shows a chunk-load fallback for a failed dynamic import (by error name)", () => {
    const chunkError = new Error("boom");
    chunkError.name = "ChunkLoadError";

    renderWithProviders(
      <GlobalErrorBoundary>
        <Boom error={chunkError} />
      </GlobalErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Couldn't load part of the app",
    );
  });

  it("shows a chunk-load fallback for a failed dynamic import (by message)", () => {
    renderWithProviders(
      <GlobalErrorBoundary>
        <Boom
          error={
            new Error("Failed to fetch dynamically imported module: /x.js")
          }
        />
      </GlobalErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Couldn't load part of the app",
    );
  });

  it("reloads the page when Reload is clicked", async () => {
    const reload = vi.fn();
    const original = window.location;
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { reload },
    });

    renderWithProviders(
      <GlobalErrorBoundary>
        <Boom error={new Error("kaboom")} />
      </GlobalErrorBoundary>,
    );
    await user.click(screen.getByRole("button", { name: /reload/i }));

    expect(reload).toHaveBeenCalledTimes(1);

    Object.defineProperty(window, "location", {
      configurable: true,
      value: original,
    });
  });
});
