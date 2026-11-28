

import { useNavigate } from "react-router-dom";
import PropTypes from 'prop-types';
import SvgBack from "../../../../commons/icons/back";
import SvgTrash from "../../../../commons/icons/Trash";
import SvgCheck from "../../../../commons/icons/Check";

const EditTab = ({ onSave, onDelete }) => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="position-relative mt-3 mb-3 search-tab">
      <button
        onClick={handleGoBack}
        className="position-absolute start-1 text-secondary d-flex align-items-center"
        style={{
          top: "50%", transform: "translateY(-50%)",
          background: "none", border: "none", padding: 0, cursor: "pointer"
        }}
      >
        <SvgBack width="1em" height="1em" color="rgb(105, 105, 105)" />
      </button>
      <div className="d-flex justify-content-center gap-4">
        <span className="fw-bold text-dark">상세</span>
      </div>

      {/* 오른쪽 액션 버튼들 */}
      <div 
        className="position-absolute end-0 d-flex align-items-center"
        style={{ top: "50%", transform: "translateY(-50%)" }}
      >
        <button
          onClick={onDelete}
          className="btn btn-link"
          style={{ textDecoration: 'none', padding: '0 0.5rem' }}
          aria-label="Delete"
        >
          <SvgTrash width="1.5em" height="1.5em" color="rgb(105, 105, 105)" />
        </button>
        <button
          onClick={onSave}
          className="btn btn-link"
          style={{ textDecoration: 'none', padding: '0 0 0 0.5rem' }}
          aria-label="Save"
        >
          <SvgCheck width="1.5em" height="1.5em" color="rgb(105, 105, 105)" strokeWidth="0.5" />
        </button>
      </div>
    </div>
  );
};

EditTab.propTypes = {
  onSave: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default EditTab;