import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { Link } from "react-router";
import { prefetch } from "../../utils/prefetch";

const preloadCreateEndpointPage = () =>
  prefetch(() => import("../../pages/CreateEndpoint"));

const AddEndpointBtn = () => {
  return (
    <Button
      component={Link}
      to="/endpoint/new"
      startIcon={<AddIcon />}
      variant="outlined"
      onMouseEnter={preloadCreateEndpointPage}
      onFocus={preloadCreateEndpointPage}
    >
      New endpoint
    </Button>
  );
};

export default AddEndpointBtn;
