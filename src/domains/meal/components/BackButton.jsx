import { useNavigate } from "react-router-dom";
import SvgBack from "../../../commons/icons/back";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="position-absolute start-1 text-secondary d-flex align-items-center"
      style={{
        background: "none",
        border: "none",
        top: "50%",
        transform: "translateY(-50%)",
        textDecoration: "none",
        cursor: "pointer"
      }}
    >
      <SvgBack width="1em" height="1em" color="rgb(105, 105, 105)" />
    </button>
  );
};

export default BackButton;