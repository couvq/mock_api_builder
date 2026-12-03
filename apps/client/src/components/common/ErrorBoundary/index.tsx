import ErrorIcon from "@mui/icons-material/Error";
import { Box, Button, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

const isChunkLoadError = (error: Error) =>
  error.name === "ChunkLoadError" ||
  /dynamically imported module|importing a module script failed/i.test(
    error.message,
  );

/**
 * App-level error boundary. Its main job is failed dynamic imports — a lazy
 * route/editor/modal chunk that 404s after a redeploy, or fails on a flaky
 * connection, would otherwise crash the whole tree; reloading re-fetches it.
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled error in the React tree:", error, info);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const chunkFailed = isChunkLoadError(error);

    return (
      <Box
        role="alert"
        sx={{
          height: "100%",
          minHeight: 220,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Stack
          spacing={1.5}
          sx={{
            alignItems: "center",
            textAlign: "center",
            maxWidth: 440,
            px: 2,
          }}
        >
          <Box
            sx={{
              width: 56,
              height: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              color: "error.main",
              bgcolor: (theme) => alpha(theme.palette.error.main, 0.12),
              "& svg": { fontSize: 28 },
            }}
          >
            <ErrorIcon />
          </Box>
          <Typography variant="h6" component="h2">
            {chunkFailed
              ? "Couldn't load part of the app"
              : "Something went wrong"}
          </Typography>
          <Typography color="text.secondary">
            {chunkFailed
              ? "This usually means a new version was just deployed. Reload to get the latest."
              : "An unexpected error occurred. Reloading the page should fix it."}
          </Typography>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Reload
          </Button>
        </Stack>
      </Box>
    );
  }
}

export default ErrorBoundary;
