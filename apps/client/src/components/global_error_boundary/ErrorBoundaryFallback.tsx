import ErrorIcon from "@mui/icons-material/Error";
import { Box, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import type {
  ErrorBoundaryActionsProps,
  ErrorBoundaryContentProps,
  ErrorBoundaryFallbackProps,
  ErrorBoundaryTitleProps,
} from "./types";

export const ErrorBoundaryTitle = ({
  children,
  component = "h2",
}: ErrorBoundaryTitleProps) => (
  <Typography variant="h6" component={component}>
    {children}
  </Typography>
);

export const ErrorBoundaryContent = ({
  children,
}: ErrorBoundaryContentProps) => (
  <Typography color="text.secondary">{children}</Typography>
);

export const ErrorBoundaryActions = ({
  children,
}: ErrorBoundaryActionsProps) => <Box>{children}</Box>;

export const ErrorBoundaryFallback = ({
  children,
}: ErrorBoundaryFallbackProps) => {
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
        {children}
      </Stack>
    </Box>
  );
};
