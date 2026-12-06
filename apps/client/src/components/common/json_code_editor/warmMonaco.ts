import { loader } from "@monaco-editor/react";

/**
 * Starts Monaco's CDN download/initialization ahead of mount so the first time
 * the user opens the JSON editor it appears without a load wait. Fire-and-forget
 * and idempotent — `loader.init()` caches its result, so the real editor mount
 * reuses it — and a failed warm is non-fatal (the mount retries), so the
 * rejection is swallowed rather than surfaced as an unhandled rejection.
 *
 * Kept in its own module (not the editor component) so it can be pulled in on
 * toggle intent without dragging `@monaco-editor` into the eager form chunk.
 */
export const warmMonaco = (): void => {
  void loader.init().catch(() => {});
};
