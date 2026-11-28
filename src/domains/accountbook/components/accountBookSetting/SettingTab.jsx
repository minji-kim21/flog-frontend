import { useNavigate } from "react-router-dom";
import SvgBack from "../../../../commons/icons/back";

const SettingTab = ({ activeTab, onTabClick }) => {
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
        <span 
          className={`fw-bold ${activeTab === 'budget' ? 'text-dark' : 'text-secondary'}`}
          onClick={() => onTabClick('budget')}
          style={{ cursor: 'pointer' }}
        >
          예산 설정
        </span>
      </div>
    </div>
  );
};

export default SettingTab;