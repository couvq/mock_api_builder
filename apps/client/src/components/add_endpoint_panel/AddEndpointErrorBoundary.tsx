import type { ReactNode } from "react";
import PanelErrorBoundary from "../global_error_boundary/PanelErrorBoundary";

const AddEndpointErrorBoundary = ({ children }: { children: ReactNode }) => (
  <PanelErrorBoundary
    logLabel="AddEndpointErrorBoundary"
    title="There was an issue loading your endpoints"
    content="Reload the page to try again."
  >
    {children}
  </PanelErrorBoundary>
);

export default AddEndpointErrorBoundary;
