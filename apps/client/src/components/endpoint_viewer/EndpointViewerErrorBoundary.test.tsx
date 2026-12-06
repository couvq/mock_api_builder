import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EndpointViewerErrorBoundary from "./EndpointViewerErrorBoundary";
import renderWithProviders from "../../test/renderWithProviders";

const user = userEvent.setup();

// A child that throws on render, to trip the boundary.
const Boom = () => {
  throw new Error("kaboom");
};

describe("EndpointViewerErrorBoundary", () => {
  beforeEach(() => {
    // React logs caught render errors to the console; silence it for the test.
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("renders its children when nothing throws", () => {
    renderWithProviders(
      <EndpointViewerErrorBoundary>
        <p>editor</p>
      </EndpointViewerErrorBoundary>,
    );

    expect(screen.getByText("editor")).toBeInTheDocument();
  });

  it("shows a fallback when a child throws", () => {
    renderWithProviders(
      <EndpointViewerErrorBoundary>
        <Boom />
      </EndpointViewerErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "There was an issue loading the endpoint editor",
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
      <EndpointViewerErrorBoundary>
        <Boom />
      </EndpointViewerErrorBoundary>,
    );
    await user.click(screen.getByRole("button", { name: /reload/i }));

    expect(reload).toHaveBeenCalledTimes(1);

    Object.defineProperty(window, "location", {
      configurable: true,
      value: original,
    });
  });
});
