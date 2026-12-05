import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddEndpointErrorBoundary from "./AddEndpointErrorBoundary";
import renderWithProviders from "../../test/renderWithProviders";

const user = userEvent.setup();

// A child that throws on render, to trip the boundary.
const Boom = () => {
  throw new Error("kaboom");
};

describe("AddEndpointErrorBoundary", () => {
  beforeEach(() => {
    // React logs caught render errors to the console; silence it for the test.
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("renders its children when nothing throws", () => {
    renderWithProviders(
      <AddEndpointErrorBoundary>
        <p>endpoints</p>
      </AddEndpointErrorBoundary>,
    );

    expect(screen.getByText("endpoints")).toBeInTheDocument();
  });

  it("shows a fallback when a child throws", () => {
    renderWithProviders(
      <AddEndpointErrorBoundary>
        <Boom />
      </AddEndpointErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "There was an issue loading your endpoints",
    );
  });

  it("re-renders its children after Try again is clicked", async () => {
    let shouldThrow = true;
    const MaybeBoom = () => {
      if (shouldThrow) throw new Error("kaboom");
      return <p>recovered</p>;
    };

    renderWithProviders(
      <AddEndpointErrorBoundary>
        <MaybeBoom />
      </AddEndpointErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();

    // The underlying problem is gone; "Try again" should re-mount the subtree.
    shouldThrow = false;
    await user.click(screen.getByRole("button", { name: /try again/i }));

    expect(screen.getByText("recovered")).toBeInTheDocument();
  });
});
