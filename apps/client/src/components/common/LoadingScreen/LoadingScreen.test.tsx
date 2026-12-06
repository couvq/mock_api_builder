import { screen } from "@testing-library/react";
import LoadingScreen from ".";
import renderWithProviders from "../../../test/renderWithProviders";

describe("LoadingScreen", () => {
  it("announces the loading status to assistive technology", () => {
    renderWithProviders(<LoadingScreen />);

    expect(screen.getByRole("status")).toHaveTextContent("Loading...");
  });
});
