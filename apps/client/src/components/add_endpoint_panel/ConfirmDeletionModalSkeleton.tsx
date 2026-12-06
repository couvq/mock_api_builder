import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Skeleton,
  Stack,
} from "@mui/material";

/**
 * Suspense fallback for the lazy-loaded ConfirmDeletionModal. Renders the same
 * Dialog shell with skeleton placeholders for the title, body and actions, so
 * the modal appears immediately on a cold load instead of a blank flash and
 * lines up with the real content when the chunk resolves. role="status"
 * announces the load to assistive technology.
 */
const ConfirmDeletionModalSkeleton = () => (
  // fullWidth + maxWidth="sm" so the shell fills the same width the real modal
  // reaches (its long body/input push it to the sm cap); without this the Dialog
  // shrinks to the sparse skeleton content and looks too narrow.
  <Dialog open fullWidth maxWidth="sm">
    <Box role="status" aria-label="Loading delete confirmation">
      <DialogTitle>
        <Skeleton variant="text" width={240} sx={{ fontSize: "1.25rem" }} />
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <Stack spacing={1}>
            <Skeleton variant="text" width="100%" />
            <Skeleton variant="text" width="92%" />
            <Skeleton variant="text" width="55%" />
          </Stack>
          {/* Confirmation text field the real modal renders below the prompt. */}
          <Skeleton variant="rounded" width="100%" height={56} />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Skeleton variant="rounded" width={72} height={36} />
        <Skeleton variant="rounded" width={96} height={36} />
      </DialogActions>
    </Box>
  </Dialog>
);

export default ConfirmDeletionModalSkeleton;
