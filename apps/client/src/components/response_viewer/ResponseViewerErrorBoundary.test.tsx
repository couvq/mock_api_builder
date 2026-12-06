import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ResponseViewerErrorBoundary from "./ResponseViewerErrorBoundary";
import renderWithProviders from "../../test/renderWithProviders";

const user = userEvent.setup();

// A child that throws on render, to trip the boundary.
const Boom = () => {
  throw new Error("kaboom");
};

describe("ResponseViewerErrorBoundary", () => {
  beforeEach(() => {
    // React logs caught render errors to the console; silence it for the test.
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("renders its children when nothing throws", () => {
    renderWithProviders(
      <ResponseViewerErrorBoundary>
        <p>response</p>
      </ResponseViewerErrorBoundary>,
    );

    expect(screen.getByText("response")).toBeInTheDocument();
  });

  it("shows a fallback when a child throws", () => {
    renderWithProviders(
      <ResponseViewerErrorBoundary>
        <Boom />
      </ResponseViewerErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "There was an issue displaying the response",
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
      <ResponseViewerErrorBoundary>
        <Boom />
      </ResponseViewerErrorBoundary>,
    );
    await user.click(screen.getByRole("button", { name: /reload/i }));

    expect(reload).toHaveBeenCalledTimes(1);

    Object.defineProperty(window, "location", {
      configurable: true,
      value: original,
    });
  });
});
