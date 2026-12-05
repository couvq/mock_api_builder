import { loader } from "@monaco-editor/react";
import { warmMonaco } from "./warmMonaco";

// warmMonaco only touches the loader; stub init() with a resolved promise and
// spy on it to assert the CDN warm is kicked off.
vi.mock("@monaco-editor/react", () => ({
  loader: { init: () => Promise.resolve(null) },
}));

describe("warmMonaco", () => {
  it("starts Monaco initialization", () => {
    const init = vi.spyOn(loader, "init");

    warmMonaco();

    expect(init).toHaveBeenCalledTimes(1);
  });

  it("swallows an initialization failure instead of rejecting", async () => {
    const init = vi
      .spyOn(loader, "init")
      .mockRejectedValueOnce(new Error("cdn unavailable"));

    expect(() => warmMonaco()).not.toThrow();

    // Let the swallowed rejection settle without becoming an unhandled rejection.
    await vi.waitFor(() => expect(init).toHaveBeenCalledTimes(1));
  });
});
