import { Button } from "@mui/material";
import { Component, type ErrorInfo, type ReactNode } from "react";
import {
  ErrorBoundaryActions,
  ErrorBoundaryContent,
  ErrorBoundaryFallback,
  ErrorBoundaryTitle,
} from "./ErrorBoundaryFallback";
import type { ErrorBoundaryState, ErrorBoundaryTitleProps } from "./types";

// Copy can be static, or derived from the caught error (e.g. chunk-load vs. generic).
type Copy = string | ((error: Error) => string);

export interface PanelErrorBoundaryProps {
  children: ReactNode;
  title: Copy;
  content: Copy;
  // Label used in the console.error line, e.g. "EndpointViewerErrorBoundary".
  logLabel: string;
  titleComponent?: ErrorBoundaryTitleProps["component"];
}

const resolve = (copy: Copy, error: Error) =>
  typeof copy === "function" ? copy(error) : copy;

/**
 * Shared error boundary: renders the common fallback with a Reload action.
 * Panels and the app-level boundary are thin wrappers that supply copy.
 */
class PanelErrorBoundary extends Component<
  PanelErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Logged for now; swap console.error for the RUM client later.
    console.error(`Unhandled error in ${this.props.logLabel}:`, error, info);
  }

  render() {
    const { error } = this.state;
    const { children, title, content, titleComponent } = this.props;
    if (!error) return children;

    return (
      <ErrorBoundaryFallback>
        <ErrorBoundaryTitle component={titleComponent}>
          {resolve(title, error)}
        </ErrorBoundaryTitle>
        <ErrorBoundaryContent>{resolve(content, error)}</ErrorBoundaryContent>
        <ErrorBoundaryActions>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Reload
          </Button>
        </ErrorBoundaryActions>
      </ErrorBoundaryFallback>
    );
  }
}

export default PanelErrorBoundary;
