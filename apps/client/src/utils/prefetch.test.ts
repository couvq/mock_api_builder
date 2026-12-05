import { prefetch } from "./prefetch";

describe("prefetch", () => {
  it("invokes the loader", () => {
    const load = vi.fn().mockResolvedValue({});
    prefetch(load);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("logs a failed load without throwing", async () => {
    const error = new Error("boom");
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    expect(() => prefetch(() => Promise.reject(error))).not.toThrow();

    await vi.waitFor(() =>
      expect(consoleError).toHaveBeenCalledWith("Prefetch failed:", error),
    );
  });
});
