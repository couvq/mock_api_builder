import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { Link } from "react-router";

const AddEndpointBtn = () => {
  return (
    <Button
      component={Link}
      to="/endpoint/new"
      startIcon={<AddIcon />}
      variant="outlined"
      onMouseEnter={() => import("../../pages/CreateEndpoint")}
      onFocus={() => import("../../pages/CreateEndpoint")}
    >
      New endpoint
    </Button>
  );
};

export default AddEndpointBtn;
