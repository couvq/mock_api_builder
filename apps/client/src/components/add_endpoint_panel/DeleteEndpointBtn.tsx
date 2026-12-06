import DeleteIcon from "@mui/icons-material/Delete";
import { IconButton } from "@mui/material";

interface DeleteEndpointBtnProps {
  onFocus: () => void;
  onMouseEnter: () => void;
  onClick: () => void;
}

const DeleteEndpointBtn = ({
  onFocus,
  onMouseEnter,
  onClick,
}: DeleteEndpointBtnProps) => {
  return (
    <IconButton
      className="hover-action-btn"
      aria-label="delete"
      size="small"
      color="error"
      sx={{
        opacity: 0,
        visibility: "hidden",
        transition: "opacity 0.15s ease, visibility 0.15s ease",
      }}
      onFocus={onFocus}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
    >
      <DeleteIcon fontSize="small" />
    </IconButton>
  );
};

export default DeleteEndpointBtn;
