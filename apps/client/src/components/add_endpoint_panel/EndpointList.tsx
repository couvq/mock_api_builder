import type { EndpointConfig } from "@mock-api-builder/schema/dist/dto/endpoint/config";
import RefreshIcon from "@mui/icons-material/Refresh";
import {
  Box,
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

const SKELETON_ROW_COUNT = 6;
// Varied path-line widths so the placeholder rows read as distinct endpoints
// rather than one uniform block.
const SKELETON_PATH_WIDTHS = ["65%", "80%", "55%", "72%", "60%", "78%"];

// Mirrors the real endpoint rows below — subheader, two-line method/path text,
// and the edit/delete action buttons in the right-hand gutter — so the panel
// does not reflow when data arrives.
const LoadingSkeleton = () => (
  <List
    subheader={<ListSubheader>Mock endpoints</ListSubheader>}
    data-testid="endpoint-list-loading-skeleton"
    sx={{ flexGrow: 1, minHeight: 0, overflowY: "hidden" }}
  >
    {Array.from({ length: SKELETON_ROW_COUNT }).map((_, i) => (
      <ListItem
        key={i}
        disablePadding
        secondaryAction={
          <Stack direction="row" spacing={0.5}>
            {/* edit + delete action buttons */}
            <Skeleton variant="circular" width={28} height={28} />
            <Skeleton variant="circular" width={28} height={28} />
          </Stack>
        }
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            width: "100%",
            py: 1,
            px: 2,
            pr: 11,
          }}
        >
          {/* method label (short, e.g. GET / POST) */}
          <Skeleton variant="text" width={40} />
          {/* path (longer, varies per row) */}
          <Skeleton
            variant="text"
            width={SKELETON_PATH_WIDTHS[i % SKELETON_PATH_WIDTHS.length]}
          />
        </Box>
      </ListItem>
    ))}
  </List>
);

const ErrorFallback = ({
  onRetry,
  isRetrying,
}: {
  onRetry: () => void;
  isRetrying: boolean;
}) => (
  <Stack
    role="alert"
    direction="column"
    spacing={2}
    sx={{
      marginTop: 2,
    }}
  >
    <Typography>An unexpected error occurred.</Typography>
    <Button
      variant="contained"
      size="small"
      startIcon={<RefreshIcon />}
      onClick={onRetry}
      loading={isRetrying}
    >
      Try again
    </Button>
  </Stack>
);

const EndpointList = ({ filter }: { filter: string }) => {
  const { activeEndpointId } = useEditor();
  const { isPending, isFetching, isError, data, refetch } = useEndpoints();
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
  if (isError)
    return <ErrorFallback onRetry={() => refetch()} isRetrying={isFetching} />;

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
