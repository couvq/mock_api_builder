import { Box, Skeleton, Stack } from "@mui/material";

/**
 * Suspense fallback for the lazy-loaded {@link EndpointEditor}. Mirrors the
 * editor's layout — header row (endpoint field + status/delay inputs + Save/Send)
 * and the 50%-width response-schema surface — so the placeholder lines up with
 * the real controls when the chunk resolves, rather than reflowing. role="status"
 * announces the load to assistive technology.
 */
const EndpointEditorSkeleton = () => (
  <Box
    data-testid="endpoint-editor-skeleton"
    role="status"
    aria-label="Loading endpoint editor"
    sx={{ height: "100%" }}
  >
    <Stack direction="column" sx={{ height: "100%", minHeight: 0 }}>
      {/* Header row: endpoint field + status/delay inputs, then Save/Send. */}
      <Stack direction="row" spacing={4} sx={{ flexShrink: 0 }}>
        <Stack direction="row" spacing={1} sx={{ flex: 1 }}>
          <Skeleton variant="rounded" height={56} sx={{ flex: 1 }} />
          <Skeleton
            variant="rounded"
            height={56}
            width={170}
            sx={{ flexShrink: 0 }}
          />
          <Skeleton
            variant="rounded"
            height={56}
            width={120}
            sx={{ flexShrink: 0 }}
          />
        </Stack>
        <Stack direction="row" spacing={1}>
          <Skeleton variant="rounded" height={36} width={72} />
          <Skeleton variant="rounded" height={36} width={72} />
        </Stack>
      </Stack>

      {/* Response-schema label + editor surface (mirrors the 50%-width editor). */}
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
        <Skeleton variant="text" width={140} sx={{ fontSize: "1rem", mb: 1 }} />
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            borderRadius: 2,
            bgcolor: "action.hover",
            p: 2,
          }}
        >
          <Stack spacing={1.5}>
            <Skeleton variant="text" width="45%" />
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="68%" />
            <Skeleton variant="text" width="74%" />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="22%" />
          </Stack>
        </Box>
      </Box>
    </Stack>
  </Box>
);

export default EndpointEditorSkeleton;
