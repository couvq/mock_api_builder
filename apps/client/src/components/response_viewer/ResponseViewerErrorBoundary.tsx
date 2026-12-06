import type { ReactNode } from "react";
import PanelErrorBoundary from "../global_error_boundary/PanelErrorBoundary";

const ResponseViewerErrorBoundary = ({ children }: { children: ReactNode }) => (
  <PanelErrorBoundary
    logLabel="ResponseViewerErrorBoundary"
    title="There was an issue displaying the response"
    content="Reload the page to try again."
  >
    {children}
  </PanelErrorBoundary>
);

export default ResponseViewerErrorBoundary;
