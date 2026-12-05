import { Box, Chip, CircularProgress, Stack, Typography } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useMockRequest } from "../../context/MockRequest/MockRequestProvider";
import { JsonEditor } from "json-edit-react";
import { useJsonEditorTheme } from "../../hooks/jsonEditorTheme";
import { MOCK_API_BASE_URL } from "../endpoint_viewer";
import { MockRequestError } from "../../api/mock_api";
import { useEditor } from "../../context/Editor/EditorContext";
import EmptyState from "../common/EmptyState";
import ResponseViewerErrorBoundary from "./ResponseViewerErrorBoundary";

const ResponseViewer = () => {
  const {
    isPending,
    isError,
    error,
    data: response,
    variables,
  } = useMockRequest();
  const { activeEndpointId } = useEditor();
  const jsonEditorTheme = useJsonEditorTheme();

  if (isPending)
    return (
      <Box>
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", mb: 1.5 }}
        >
          <Chip label="Sending..." color="info" />
          <Typography>
            {variables.method} {`${MOCK_API_BASE_URL}${variables.path}`}
          </Typography>
        </Stack>
        <CircularProgress data-testid="response-viewer-loading" />
      </Box>
    );

  if (isError)
    return (
      <Chip
        label={
          error instanceof MockRequestError
            ? `${error.status} ${error.statusText}`
            : "Request failed"
        }
        color="error"
      />
    );

  if (response === undefined)
    return activeEndpointId ? (
      <EmptyState
        icon={<SendIcon />}
        title="No response yet"
        description="Press Send to see the response here."
      />
    ) : (
      <EmptyState
        muted
        icon={<SendIcon />}
        title="No response to show"
        description="Select an endpoint, then press Send. The response will appear here."
      />
    );

  return (
    <Box
      data-testid="response-json-viewer"
      sx={{
        height: "100%",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Keep the status + timing header pinned while only the JSON response
          below it scrolls. */}
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", mb: 1.5, flexShrink: 0 }}
      >
        <Chip
          label={`${response.status} ${response.statusText}`}
          color="success"
        />
        <Typography>
          {response.timeMs} ms {response.sizeBytes} B
        </Typography>
      </Stack>
      <Box sx={{ flex: 1, minHeight: 0, overflow: "auto" }}>
        <JsonEditor data={response.data} theme={jsonEditorTheme} viewOnly />
      </Box>
    </Box>
  );
};

const ResponseViewerPanel = () => (
  <ResponseViewerErrorBoundary>
    <ResponseViewer />
  </ResponseViewerErrorBoundary>
);

export default ResponseViewerPanel;
