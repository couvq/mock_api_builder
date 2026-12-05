import type { ReactNode } from "react";

export interface ErrorBoundaryProps {
  children: ReactNode;
}

export interface ErrorBoundaryState {
  error: Error | null;
}

export interface ErrorBoundaryTitleProps {
  children: ReactNode;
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
