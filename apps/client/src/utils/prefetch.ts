/**
 * Prefetches a module by calling the provided load function and logging any errors.
 * This is useful for preloading modules that may be needed soon, improving perceived performance.
 *
 * @param load - A function that returns a promise resolving to the module to be prefetched.
 */
export const prefetch = (load: () => Promise<unknown>) => {
  // Non-fatal (the real import retries); logged for the RUM swap later.
  void load().catch((error) => console.error("Prefetch failed:", error));
};
