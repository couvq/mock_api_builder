import { screen } from "@testing-library/react";
import EndpointEditorSkeleton from "./EndpointEditorSkeleton";
import renderWithProviders from "../../test/renderWithProviders";

describe("EndpointEditorSkeleton", () => {
  it("exposes a loading status to assistive technology", () => {
    renderWithProviders(<EndpointEditorSkeleton />);

    expect(
      screen.getByRole("status", { name: /loading endpoint editor/i }),
    ).toBeInTheDocument();
  });
});
