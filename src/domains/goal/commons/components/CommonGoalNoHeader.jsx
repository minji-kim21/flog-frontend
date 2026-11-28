import React from "react";
import PropTypes from "prop-types";
import "../css/CommonGoalNoHeader.css";

export default function CommonGoalNoHeader({ title }) {
    return (
        <div className="common-goal-noHeader-wrapper">
            <div className="common-goal-noHeader-header">
                <span className="common-goal-noHeader-title text-small">
                    {title.length > 9 ? `${title.slice(0, 7)}...` : title}
                </span>
            </div>
        </div>
    );
}

CommonGoalNoHeader.propTypes = {
    title: PropTypes.node.isRequired, // 문자열뿐 아니라 JSX도 받을 수 있게
};