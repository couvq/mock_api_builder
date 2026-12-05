import { Button } from "@mui/material";
import { Component, type ErrorInfo } from "react";
import {
  ErrorBoundaryActions,
  ErrorBoundaryContent,
  ErrorBoundaryFallback,
  ErrorBoundaryTitle,
} from "./ErrorBoundaryFallback";
import type { ErrorBoundaryProps, ErrorBoundaryState } from "./types";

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
class GlobalErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Logged for now; swap console.error for the RUM client later.
    console.error("Unhandled error in the React tree:", error, info);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const chunkFailed = isChunkLoadError(error);

    return (
      <ErrorBoundaryFallback>
        <ErrorBoundaryTitle component="h1">
          {chunkFailed
            ? "Couldn't load part of the app"
            : "Something went wrong"}
        </ErrorBoundaryTitle>
        <ErrorBoundaryContent>
          {chunkFailed
            ? "Try refreshing the page."
            : "An unexpected error occurred. Try refreshing the page."}
        </ErrorBoundaryContent>
        <ErrorBoundaryActions>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Reload
          </Button>
        </ErrorBoundaryActions>
      </ErrorBoundaryFallback>
    );
  }
}

export default GlobalErrorBoundary;
