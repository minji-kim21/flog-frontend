import React from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import "../css/CommonGoalHeader.css";

export default function CommonNaviGoalHeader({ title , link}) {

    const navigate = useNavigate();

    return (
        <div className="common-goal-detailPhoto-wrapper">
            <div className="common-goal-detailPhoto-header">
                <button
                    type="button"
                    className="common-goal-detailPhoto-back-btn"
                    onClick={() => navigate(link)}
                >
                    <i className="fa-solid fa-chevron-left text-small me-2" style={{ color: '#484848' }}></i>
                </button>
                <span className="common-goal-offcanvas-title text-small">{title.length > 9 ? `${title.slice(0, 7)}...` : title}</span>
            </div>
        </div>
    );
}

CommonNaviGoalHeader.propTypes = {
    title: PropTypes.node.isRequired, // 문자열뿐 아니라 JSX도 받을 수 있게
    // onBack: PropTypes.func.isRequired,
    link: PropTypes.string.isRequired,
};


