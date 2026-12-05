import { Box, CircularProgress, Skeleton, Typography } from "@mui/material";

// Each entry is a skeleton "code line": its indent level (JSON nesting depth)
// and the bar width; `null` is a blank numbered line below the content. The
// shape mirrors a small nested JSON object so the placeholder reads as code.
const LINES: ReadonlyArray<{
  indent: 0 | 1 | 2;
  width: number | string;
} | null> = [
  { indent: 0, width: 24 }, // {
  { indent: 1, width: "45%" },
  { indent: 2, width: "82%" },
  { indent: 2, width: "76%" },
  { indent: 2, width: "74%" },
  { indent: 2, width: "78%" },
  { indent: 1, width: 40 },
  { indent: 0, width: 24 }, // }
  null,
  null,
  null,
  null,
  null,
];

// 2-space JSON indent, in px, keyed by nesting depth.
const INDENT_PX = [0, 16, 32] as const;

/**
 * Fallback shown while the Monaco JSON editor loads — both while its lazy chunk
 * downloads (the schema editor's Suspense boundary) and while Monaco's CDN
 * runtime initialises (the `<Editor loading>` prop). Mimics the editor's
 * line-number gutter and a few lines of code over the same solarized surface, so
 * switching to the live editor doesn't flash or reflow. role="status" announces
 * the load to assistive technology.
 */
const EditorSkeleton = () => (
  <Box
    role="status"
    aria-label="Loading editor"
    sx={(theme) => ({
      position: "relative",
      width: "100%",
      height: "100%",
      borderRadius: 2,
      overflow: "hidden",
      py: 1,
      // Match Monaco's solarized editor background so the live editor fades in
      // over the same colour instead of flashing. Mirrors config/solarized*Theme.
      backgroundColor: "#FDF6E3",
      ...theme.applyStyles("dark", { backgroundColor: "#002B36" }),
    })}
  >
    {LINES.map((line, index) => (
      <Box
        key={index}
        sx={{ display: "flex", alignItems: "center", height: 24 }}
      >
        <Box
          component="span"
          aria-hidden
          sx={{
            width: 48,
            flexShrink: 0,
            pr: 1.5,
            textAlign: "right",
            color: "text.disabled",
            fontFamily: "ui-monospace, monospace",
            fontSize: 13,
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          {index + 1}
        </Box>
        <Box
          sx={{ flex: 1, minWidth: 0, pl: `${INDENT_PX[line?.indent ?? 0]}px` }}
        >
          {line && (
            <Skeleton variant="rounded" height={12} width={line.width} />
          )}
        </Box>
      </Box>
    ))}
    <Box
      sx={{
        position: "absolute",
        bottom: 12,
        right: 16,
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      <CircularProgress size={16} aria-hidden />
      <Typography variant="body2" color="text.secondary">
        Loading editor…
      </Typography>
    </Box>
  </Box>
);

export default EditorSkeleton;
