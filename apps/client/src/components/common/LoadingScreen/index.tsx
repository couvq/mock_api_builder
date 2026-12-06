import { Box, CircularProgress, Stack, Typography } from "@mui/material";

const LoadingScreen = () => (
  <Box
    sx={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      bgcolor: "background.default",
    }}
  >
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <CircularProgress size={56} aria-hidden />
      <Typography role="status" color="text.secondary">
        Loading...
      </Typography>
    </Stack>
  </Box>
);

export default LoadingScreen;
