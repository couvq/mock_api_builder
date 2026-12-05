import { type EndpointConfig } from "@mock-api-builder/schema";
import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
  Tooltip,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import isEqual from "lodash/isEqual";
import { updateEndpoint } from "../../api/endpoint";
import { useEditorDispatch } from "../../context/Editor/EditorContext";
import { useMockRequest } from "../../context/MockRequest/MockRequestProvider";
import { useEndpoints } from "../../hooks/endpoints";
import { useToast } from "../../hooks/toast";
import DelayInput from "../common/delay_input";
import SchemaEditor from "../common/schema_editor";
import StatusCodeInput from "../common/status_code_input";
import { MOCK_API_BASE_URL } from "./constants";

interface EndpointEditorProps {
  /** The active endpoint draft to edit. Supplied by EndpointViewer, which
   * guards against the null case and renders an empty state instead. */
  draft: EndpointConfig;
}

/**
 * The response-schema editing surface: endpoint fields, Save/Send controls and
 * the schema editor. Lazy-loaded by EndpointViewer so its heavy subtree
 * (schema editor, zod-backed inputs, json-edit-react) stays off the dashboard's
 * initial paint until an endpoint is actually selected.
 */
const EndpointEditor = ({ draft }: EndpointEditorProps) => {
  const toast = useToast();
  const dispatch = useEditorDispatch();
  const { isSuccess, data } = useEndpoints();
  const queryClient = useQueryClient();
  const updateEndpointMutation = useMutation({
    mutationFn: updateEndpoint,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["endpoints"] });
      toast.success("Endpoint saved successfully.");
    },
  });
  const serveMockRequestMutation = useMockRequest();

  const { id, method, path, responseSchema } = draft;

  const matchesServerData =
    isSuccess &&
    isEqual(
      data.find((value) => value.id === id),
      draft,
    );
  const isEditing = !matchesServerData;

  const updateDraft = (changes: Partial<EndpointConfig>) =>
    dispatch({ type: "UPDATE_DRAFT", draft: { ...draft, ...changes } });

  const handleSave = () => updateEndpointMutation.mutate(draft);

  const handleSend = () => serveMockRequestMutation.mutate({ method, path });

  return (
    <Box data-testid="endpoint-viewer" sx={{ height: "100%" }}>
      <Stack direction="column" sx={{ height: "100%", minHeight: 0 }}>
        <Stack
          direction="row"
          spacing={4}
          sx={{
            // Fixed header: the endpoint input + Save/Send buttons stay in
            // place while only the response schema below scrolls.
            flexShrink: 0,
          }}
        >
          <Stack direction="row" spacing={1} sx={{ flex: 1 }}>
            <TextField
              fullWidth
              label="Endpoint"
              value={path}
              onChange={(e) => updateDraft({ path: e.target.value })}
              slotProps={{
                input: {
                  startAdornment: (
                    <>
                      <InputAdornment position="start">
                        <Select
                          value={method}
                          onChange={(e) =>
                            updateDraft({ method: e.target.value })
                          }
                          variant="standard"
                          disableUnderline
                          SelectDisplayProps={{ "aria-label": "HTTP method" }}
                        >
                          <MenuItem value="GET">GET</MenuItem>
                          <MenuItem value="POST">POST</MenuItem>
                        </Select>
                      </InputAdornment>
                      {MOCK_API_BASE_URL}
                    </>
                  ),
                },
              }}
            />

            <StatusCodeInput
              size="medium"
              sx={{ width: 170, flexShrink: 0 }}
              value={draft.statusCode}
              onValueChange={(value) => updateDraft({ statusCode: value })}
            />

            <DelayInput
              size="medium"
              sx={{ width: 120, flexShrink: 0 }}
              value={draft.delay}
              onValueChange={(value) => updateDraft({ delay: value ?? 0 })}
            />
          </Stack>

          <Stack direction="row" spacing={1}>
            <Button
              variant="outlined"
              onClick={handleSave}
              loading={updateEndpointMutation.isPending}
            >
              Save
            </Button>
            {isEditing ? (
              <Tooltip
                describeChild
                title="Cannot send mock requests while editing."
              >
                <span style={{ display: "flex" }}>
                  <Button variant="contained" disabled>
                    Send
                  </Button>
                </span>
              </Tooltip>
            ) : (
              <Button
                variant="contained"
                onClick={handleSend}
                loading={serveMockRequestMutation.isPending}
              >
                Send
              </Button>
            )}
          </Stack>
        </Stack>
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            width: "50%",
            mt: 3,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <SchemaEditor
            value={responseSchema}
            onChange={(next) => updateDraft({ responseSchema: next })}
          />
        </Box>
      </Stack>
    </Box>
  );
};

export default EndpointEditor;
