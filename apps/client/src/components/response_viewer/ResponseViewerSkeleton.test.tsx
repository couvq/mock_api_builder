import { screen } from "@testing-library/react";
import ResponseViewerSkeleton from "./ResponseViewerSkeleton";
import renderWithProviders from "../../test/renderWithProviders";

describe("ResponseViewerSkeleton", () => {
  it("exposes a loading status to assistive technology", () => {
    renderWithProviders(<ResponseViewerSkeleton />);

    expect(
      screen.getByRole("status", { name: /loading response/i }),
    ).toBeInTheDocument();
  });
});
