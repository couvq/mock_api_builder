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

class EndpointViewerErrorBoundary extends Component<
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
      "Unhandled error in EndpointViewerErrorBoundary:",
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
          There was an issue loading the endpoint editor
        </ErrorBoundaryTitle>
        <ErrorBoundaryContent>
          Try again, or reload the page if the issue persists.
        </ErrorBoundaryContent>
        <ErrorBoundaryActions>
          <Button
            variant="contained"
            onClick={() => this.setState({ error: null })}
          >
            Try again
          </Button>
        </ErrorBoundaryActions>
      </ErrorBoundaryFallback>
    );
  }
}

export default EndpointViewerErrorBoundary;
