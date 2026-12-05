import { Box, Skeleton, Stack } from "@mui/material";

// Mirror config/jsonEditorTheme's container (surface + border), so the live
// json-edit-react viewer fades in over the same panel instead of flashing.
const SURFACE = { light: "#f5f5f5", dark: "#22262c" };
const BORDER = { light: "#d5d9de", dark: "#343a42" };

// Body lines: JSON nesting depth + width, mirroring a small response object;
// the final entry is the closing brace.
const BODY_LINES: ReadonlyArray<{ indent: 0 | 1 | 2; width: string }> = [
  { indent: 0, width: "36%" },
  { indent: 1, width: "56%" },
  { indent: 2, width: "46%" },
  { indent: 1, width: "64%" },
  { indent: 1, width: "54%" },
  { indent: 1, width: "60%" },
  { indent: 0, width: "14%" },
];
const INDENT_PX = [0, 24, 48] as const;

/**
 * Suspense fallback for the lazy-loaded ResponseViewer. Mirrors the panel's
 * layout — a status-chip header row over a bordered code surface — so the panel
 * holds its shape while the chunk (and json-edit-react) loads instead of a blank
 * flash. role="status" announces the load to assistive technology.
 */
const ResponseViewerSkeleton = () => (
  <Box
    role="status"
    aria-label="Loading response"
    sx={{
      height: "100%",
      minHeight: 0,
      display: "flex",
      flexDirection: "column",
    }}
  >
    {/* Header: status chip + request/timing placeholders. */}
    <Stack
      direction="row"
      spacing={2}
      sx={{ alignItems: "center", mb: 1.5, flexShrink: 0 }}
    >
      <Skeleton
        variant="rounded"
        width={104}
        height={32}
        sx={{ borderRadius: "16px" }}
      />
      <Skeleton variant="rounded" width={72} height={22} />
      <Skeleton variant="rounded" width={64} height={22} />
      <Skeleton variant="rounded" width="42%" height={22} />
    </Stack>

    {/* Body: the json-edit-react viewer surface with nested code lines. */}
    <Box
      sx={(theme) => ({
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
        p: 2,
        borderRadius: "8px",
        border: `1px solid ${BORDER.light}`,
        backgroundColor: SURFACE.light,
        ...theme.applyStyles("dark", {
          border: `1px solid ${BORDER.dark}`,
          backgroundColor: SURFACE.dark,
        }),
      })}
    >
      <Stack spacing={1}>
        {BODY_LINES.map((line, index) => (
          <Skeleton
            key={index}
            variant="rounded"
            height={12}
            width={line.width}
            sx={{ ml: `${INDENT_PX[line.indent]}px` }}
          />
        ))}
      </Stack>
    </Box>
  </Box>
);

export default ResponseViewerSkeleton;
