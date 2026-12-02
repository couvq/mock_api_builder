import { Box, Link } from "@mui/material";
import AddEndpointPanel from "../../components/add_endpoint_panel";
import ThemeToggle from "../../components/common/ThemeToggle";
import DashboardLayout from "../../components/dashboard_layout";
import EndpointViewer from "../../components/endpoint_viewer";
import ResponseViewer from "../../components/response_viewer";

const Dashboard = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/*
        Skip link: the first focusable element on the page, so a keyboard/SR
        user can jump straight to the endpoints panel — the entry point for
        adding and selecting endpoints (the editor is empty until one is
        chosen). Hidden until focused. `#endpoints` targets the `<nav>` in
        DashboardLayout — keep this fragment in sync with the `id` there.
      */}
      <Link
        href="#endpoints"
        sx={{
          border: 0,
          clip: "rect(0 0 0 0)",
          clipPath: "inset(50%)",
          height: "1px",
          width: "1px",
          margin: "-1px",
          padding: 0,
          overflow: "hidden",
          position: "absolute",
          whiteSpace: "nowrap",
          "&:focus": {
            clip: "auto",
            clipPath: "none",
            height: "auto",
            width: "auto",
            margin: 0,
            overflow: "visible",
            whiteSpace: "normal",
            position: "fixed",
            top: (theme) => theme.spacing(1),
            left: (theme) => theme.spacing(1),
            zIndex: (theme) => theme.zIndex.tooltip,
            px: 2,
            py: 1,
            borderRadius: 1,
            bgcolor: "background.paper",
            border: 1,
            borderColor: "divider",
          },
        }}
      >
        Skip to endpoints
      </Link>
      <header>
        <ThemeToggle />
      </header>
      <Box sx={{ flex: 1, minHeight: 0 }}>
        <DashboardLayout
          sidePanel={<AddEndpointPanel />}
          editorPanel={<EndpointViewer />}
          responsePanel={<ResponseViewer />}
        />
      </Box>
    </Box>
  );
};

export default Dashboard;
