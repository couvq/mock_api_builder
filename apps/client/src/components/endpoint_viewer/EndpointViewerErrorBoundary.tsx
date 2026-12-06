import type { ReactNode } from "react";
import PanelErrorBoundary from "../global_error_boundary/PanelErrorBoundary";

const EndpointViewerErrorBoundary = ({ children }: { children: ReactNode }) => (
  <PanelErrorBoundary
    logLabel="EndpointViewerErrorBoundary"
    title="There was an issue loading the endpoint editor"
    content="Reload the page to try again."
  >
    {children}
  </PanelErrorBoundary>
);

export default EndpointViewerErrorBoundary;
