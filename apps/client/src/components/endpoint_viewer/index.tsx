import { lazy, Suspense } from "react";
import ApiIcon from "@mui/icons-material/Api";
import EmptyState from "../common/EmptyState";
import { useEditor } from "../../context/Editor/EditorContext";
import { useEndpoints } from "../../hooks/endpoints";
import EndpointViewerErrorBoundary from "./EndpointViewerErrorBoundary";
import EndpointEditorSkeleton from "./EndpointEditorSkeleton";

export { MOCK_API_BASE_URL } from "./constants";

const EndpointEditor = lazy(() => import("./EndpointEditor"));

const EndpointViewer = () => {
  const { activeEndpointId, draft } = useEditor();
  const { isSuccess, data } = useEndpoints();

  if (!activeEndpointId || !draft) {
    const hasNoEndpoints = isSuccess && data.length === 0;
    return hasNoEndpoints ? (
      <EmptyState
        icon={<ApiIcon />}
        title="No endpoints yet"
        description="Create a mock endpoint to get started."
      />
    ) : (
      <EmptyState
        icon={<ApiIcon />}
        title="Select an endpoint"
        description="Choose a mock endpoint from the list to view its response schema."
      />
    );
  }

  return (
    <Suspense fallback={<EndpointEditorSkeleton />}>
      <EndpointEditor draft={draft} />
    </Suspense>
  );
};

const EndpointViewerPanel = () => (
  <EndpointViewerErrorBoundary>
    <EndpointViewer />
  </EndpointViewerErrorBoundary>
);

export default EndpointViewerPanel;
