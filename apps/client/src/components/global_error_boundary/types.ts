import type { ReactNode } from "react";

export interface ErrorBoundaryProps {
  children: ReactNode;
}

export interface ErrorBoundaryState {
  error: Error | null;
}

export interface ErrorBoundaryTitleProps {
  children: ReactNode;
  // The semantic heading element. Defaults to "h2" for panel-level boundaries;
  // the app-level boundary passes "h1" since it owns the only heading on screen.
  component?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export interface ErrorBoundaryContentProps {
  children: ReactNode;
}

export interface ErrorBoundaryActionsProps {
  children: ReactNode;
}

export interface ErrorBoundaryFallbackProps {
  children: ReactNode;
}
