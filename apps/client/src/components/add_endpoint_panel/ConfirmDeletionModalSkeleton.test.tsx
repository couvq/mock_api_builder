import { screen } from "@testing-library/react";
import ConfirmDeletionModalSkeleton from "./ConfirmDeletionModalSkeleton";
import renderWithProviders from "../../test/renderWithProviders";

describe("ConfirmDeletionModalSkeleton", () => {
  it("exposes a loading status to assistive technology", () => {
    renderWithProviders(<ConfirmDeletionModalSkeleton />);

    expect(
      screen.getByRole("status", { name: /loading delete confirmation/i }),
    ).toBeInTheDocument();
  });
});
