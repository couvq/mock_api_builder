import type { ReactNode } from "react";
import PanelErrorBoundary from "./PanelErrorBoundary";

const isChunkLoadError = (error: Error) =>
  error.name === "ChunkLoadError" ||
  /dynamically imported module|importing a module script failed/i.test(
    error.message,
  );

/**
 * App-level error boundary. Its main job is failed dynamic imports — a lazy
 * route/editor/modal chunk that 404s after a redeploy, or fails on a flaky
 * connection, would otherwise crash the whole tree; reloading re-fetches it.
 */
const GlobalErrorBoundary = ({ children }: { children: ReactNode }) => (
  <PanelErrorBoundary
    logLabel="the React tree"
    titleComponent="h1"
    title={(error) =>
      isChunkLoadError(error)
        ? "Couldn't load part of the app"
        : "Something went wrong"
    }
    content={(error) =>
      isChunkLoadError(error)
        ? "Try refreshing the page."
        : "An unexpected error occurred. Try refreshing the page."
    }
  >
    {children}
  </PanelErrorBoundary>
);

export default GlobalErrorBoundary;
