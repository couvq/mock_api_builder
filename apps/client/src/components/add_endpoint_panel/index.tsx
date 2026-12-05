import { Container, Stack, TextField } from "@mui/material";
import AddEndpointBtn from "./AddEndpointBtn";
import EndpointList from "./EndpointList";
import { useState } from "react";
import AddEndpointErrorBoundary from "./AddEndpointErrorBoundary";

const AddEndpointPanel = () => {
  const [filter, setFilter] = useState("");

  return (
    <AddEndpointErrorBoundary>
      <Container
        sx={{
          width: "100%",
          minWidth: 0,
          height: "100%",
          padding: 2,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <Stack direction="column" sx={{ height: "100%", minHeight: 0 }}>
          <AddEndpointBtn />
          <br />
          <TextField
            placeholder="Search endpoints"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <EndpointList filter={filter} />
        </Stack>
      </Container>
    </AddEndpointErrorBoundary>
  );
};

export default AddEndpointPanel;
