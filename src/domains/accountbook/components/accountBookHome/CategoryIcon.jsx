import React from 'react';
import PropTypes from 'prop-types';

// TODO: 아이콘 이름을 기반으로 실제 아이콘 컴포넌트를 렌더링하도록 확장할 수 있습니다.
// 현재는 카테고리 색상을 가진 상자를 표시합니다.
const CategoryIcon = ({ color }) => {
  return (
    <div 
      style={{ 
        width: '36px', 
        height: '36px', 
        backgroundColor: color || '#f5f5f5', 
        borderRadius: '8px',
      }} 
    />
  );
};

CategoryIcon.propTypes = {
  color: PropTypes.string.isRequired,
};

export default CategoryIcon;