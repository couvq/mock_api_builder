import type { EndpointConfig } from "@mock-api-builder/schema/dist/dto/endpoint/config";
import RefreshIcon from "@mui/icons-material/Refresh";
import {
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListSubheader,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { lazy, Suspense, useState } from "react";
import {
  useEditor,
  useEditorDispatch,
} from "../../context/Editor/EditorContext";
import { useEndpoints } from "../../hooks/endpoints";
import { prefetch } from "../../utils/prefetch";
import ConfirmDeletionModalSkeleton from "./ConfirmDeletionModalSkeleton";
import DeleteEndpointBtn from "./DeleteEndpointBtn";
import EditEndpointBtn from "./EditEndpointBtn";

const ConfirmDeletionModal = lazy(() => import("./ConfirmDeletionModal"));

const preloadConfirmDeletionModal = () =>
  prefetch(() => import("./ConfirmDeletionModal"));
const preloadEndpointEditor = () =>
  prefetch(() => import("../endpoint_viewer/EndpointEditor"));

const LoadingSkeleton = () => (
  <Stack
    direction="column"
    spacing={0.5}
    data-testid="endpoint-list-loading-skeleton"
  >
    {Array.from({ length: 5 }).map((_, i) => (
      <Skeleton key={i} variant="rectangular" width={"100%"} height={20} />
    ))}
  </Stack>
);

const ErrorFallback = ({ onRetry }: { onRetry: () => void }) => (
  <Stack
    direction="column"
    spacing={2}
    sx={{
      marginTop: 2,
    }}
  >
    <h3>An unexpected network error occurred.</h3>
    <Button
      variant="contained"
      size="small"
      startIcon={<RefreshIcon />}
      onClick={onRetry}
    >
      Try again
    </Button>
  </Stack>
);

const EndpointList = ({ filter }: { filter: string }) => {
  const { activeEndpointId } = useEditor();
  const { isPending, isError, data, refetch } = useEndpoints();
  const dispatch = useEditorDispatch();
  // The delete confirmation modal is rendered once, outside the list rows, so
  // its events never bubble through the React tree into a ListItemButton.
  const [pendingDeleteEndpoint, setPendingDeleteEndpoint] =
    useState<EndpointConfig | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  let filteredData: EndpointConfig[] = [];
  if (data) {
    filteredData = data.filter((endpoint) =>
      endpoint.path.toLowerCase().includes(filter.toLowerCase()),
    );
  }

  const handleListItemClick = (endpoint: EndpointConfig) =>
    dispatch({ type: "ADD_ENDPOINT", endpoint });

  const openDeleteModal = (endpoint: EndpointConfig) => {
    setPendingDeleteEndpoint(endpoint);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => setIsDeleteModalOpen(false);

  if (isPending) return <LoadingSkeleton />;
  if (isError) return <ErrorFallback onRetry={refetch} />;

  return (
    <>
      <List
        subheader={<ListSubheader>Mock endpoints</ListSubheader>}
        sx={{ flexGrow: 1, minHeight: 0, overflowY: "auto" }}
      >
        {filteredData.map((endpoint) => (
          <ListItem
            key={endpoint.id}
            disablePadding
            secondaryAction={
              <Stack direction="row" spacing={0.5}>
                <EditEndpointBtn endpointId={endpoint.id} />
                <DeleteEndpointBtn
                  onFocus={preloadConfirmDeletionModal}
                  onMouseEnter={preloadConfirmDeletionModal}
                  onClick={() => openDeleteModal(endpoint)}
                />
              </Stack>
            }
            sx={{
              // Reveal the delete button on hover, or when any descendant (the
              // row button or the delete button) is focused, so keyboard users
              // can tab to the row and reach the now-visible delete button.
              "&:hover .hover-action-btn, &:focus-within .hover-action-btn": {
                opacity: 1,
                visibility: "visible",
              },
              // Touch devices have no hover, so keep the button always visible.
              "@media (hover: none)": {
                "& .hover-action-btn": {
                  opacity: 1,
                  visibility: "visible",
                },
              },
            }}
          >
            <ListItemButton
              selected={activeEndpointId === endpoint.id}
              onFocus={preloadEndpointEditor}
              onMouseEnter={preloadEndpointEditor}
              onClick={() => handleListItemClick(endpoint)}
              sx={{ pr: 11 }}
            >
              <ListItemText
                primary={
                  <>
                    <Typography>{endpoint.method}</Typography>
                    <Typography
                      sx={{ whiteSpace: "nowrap", overflowX: "auto" }}
                    >
                      /{endpoint.path}
                    </Typography>
                  </>
                }
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Typography>
        {filteredData.length === 1
          ? "1 endpoint"
          : `${filteredData.length} endpoints`}
      </Typography>
      <Suspense fallback={<ConfirmDeletionModalSkeleton />}>
        {pendingDeleteEndpoint && (
          <ConfirmDeletionModal
            isOpen={isDeleteModalOpen}
            endpoint={pendingDeleteEndpoint}
            onClose={closeDeleteModal}
          />
        )}
      </Suspense>
    </>
  );
};

export default EndpointList;
