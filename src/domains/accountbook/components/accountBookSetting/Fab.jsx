import React from 'react';
import PropTypes from 'prop-types';
import '../accountBookSetting/css/Fab.css';

/**
 * 카테고리 설정 화면 전용 Floating Action Button (FAB)
 * @param {object} props - 컴포넌트 props
 * @param {React.ReactNode} props.icon - 버튼에 표시될 아이콘
 * @param {Function} props.onClick - 버튼 클릭 시 실행될 함수
 * @param {string} [props.className] - 추가적인 CSS 클래스
 */
const Fab = ({ icon, onClick, className = '' }) => (
  <button type="button" className={`custom-fab-button ${className}`} onClick={onClick}>
    {icon}
  </button>
);

Fab.propTypes = {
  icon: PropTypes.node.isRequired,
  onClick: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default Fab;