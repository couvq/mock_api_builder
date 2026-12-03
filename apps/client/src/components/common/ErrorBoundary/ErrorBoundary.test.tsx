import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorBoundary from ".";
import renderWithProviders from "../../../test/renderWithProviders";

const user = userEvent.setup();

// A child that throws on render, to trip the boundary.
const Boom = ({ error }: { error: Error }) => {
  throw error;
};

describe("ErrorBoundary", () => {
  it("renders its children when nothing throws", () => {
    renderWithProviders(
      <ErrorBoundary>
        <p>all good</p>
      </ErrorBoundary>,
    );

    expect(screen.getByText("all good")).toBeInTheDocument();
  });

  it("shows a generic fallback when a child throws", () => {
    // React logs caught render errors to the console; silence it for the test.
    vi.spyOn(console, "error").mockImplementation(() => {});

    renderWithProviders(
      <ErrorBoundary>
        <Boom error={new Error("kaboom")} />
      </ErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Something went wrong");
  });

  it("shows a chunk-load fallback for a failed dynamic import (by error name)", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const chunkError = new Error("boom");
    chunkError.name = "ChunkLoadError";

    renderWithProviders(
      <ErrorBoundary>
        <Boom error={chunkError} />
      </ErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Couldn't load part of the app",
    );
  });

  it("shows a chunk-load fallback for a failed dynamic import (by message)", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    renderWithProviders(
      <ErrorBoundary>
        <Boom
          error={
            new Error("Failed to fetch dynamically imported module: /x.js")
          }
        />
      </ErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Couldn't load part of the app",
    );
  });

  it("reloads the page when Reload is clicked", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const reload = vi.fn();
    const original = window.location;
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { reload },
    });

    renderWithProviders(
      <ErrorBoundary>
        <Boom error={new Error("kaboom")} />
      </ErrorBoundary>,
    );
    await user.click(screen.getByRole("button", { name: /reload/i }));

    expect(reload).toHaveBeenCalledTimes(1);

    Object.defineProperty(window, "location", {
      configurable: true,
      value: original,
    });
  });
});
