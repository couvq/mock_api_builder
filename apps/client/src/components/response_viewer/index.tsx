import { lazy, Suspense } from "react";
import ResponseViewerErrorBoundary from "./ResponseViewerErrorBoundary";
import ResponseViewerSkeleton from "./ResponseViewerSkeleton";

const ResponseViewerContent = lazy(() => import("./ResponseViewerContent"));

const ResponseViewerPanel = () => (
  <ResponseViewerErrorBoundary>
    <Suspense fallback={<ResponseViewerSkeleton />}>
      <ResponseViewerContent />
    </Suspense>
  </ResponseViewerErrorBoundary>
);

export default ResponseViewerPanel;
