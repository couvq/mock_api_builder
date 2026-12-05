import { screen } from "@testing-library/react";
import EditorSkeleton from "./EditorSkeleton";
import renderWithProviders from "../../../test/renderWithProviders";

describe("EditorSkeleton", () => {
  it("exposes a loading status to assistive technology", () => {
    renderWithProviders(<EditorSkeleton />);

    expect(
      screen.getByRole("status", { name: /loading editor/i }),
    ).toBeInTheDocument();
  });
});
