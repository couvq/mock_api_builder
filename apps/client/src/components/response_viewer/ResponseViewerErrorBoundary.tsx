import { Button } from "@mui/material";
import { Component, type ErrorInfo } from "react";
import {
  ErrorBoundaryActions,
  ErrorBoundaryContent,
  ErrorBoundaryFallback,
  ErrorBoundaryTitle,
} from "../global_error_boundary/ErrorBoundaryFallback";
import type {
  ErrorBoundaryProps,
  ErrorBoundaryState,
} from "../global_error_boundary/types";

class ResponseViewerErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Logged for now; swap console.error for the RUM client later.
    console.error(
      "Unhandled error in ResponseViewerErrorBoundary:",
      error,
      info,
    );
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <ErrorBoundaryFallback>
        <ErrorBoundaryTitle>
          There was an issue displaying the response
        </ErrorBoundaryTitle>
        <ErrorBoundaryContent>
          Reload the page to try again.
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

export default ResponseViewerErrorBoundary;
