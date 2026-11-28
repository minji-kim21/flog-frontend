import React from 'react';
import PropTypes from 'prop-types';
import { Button } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import './css/CategoryItem.css';
import { getCategoryIcon } from '../../components/services/categoryIcons';

const CategoryItem = ({ category, onEdit, onDelete, isDeletable }) => {
  const IconComponent = getCategoryIcon(category.icon);
  
  return (
    <li className="category-item">
      <div className="category-info">
        <span className="category-icon">
          <IconComponent width="24px" height="24px" color="rgb(105, 105, 105)" />
        </span>
        <span className="category-name">{category.name}</span>
        {category.isDefault && <span className="default-tag">기본</span>}
      </div>
      <div className="category-actions">
        {isDeletable && (
          <>
            <Button type="text" icon={<EditOutlined />} onClick={onEdit} aria-label="수정" />
            <Button type="text" danger icon={<DeleteOutlined />} onClick={onDelete} aria-label="삭제" />
          </>
        )}
      </div>
    </li>
  );
};

CategoryItem.propTypes = {
  category: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    isDefault: PropTypes.bool,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  isDeletable: PropTypes.bool.isRequired,
};

export default CategoryItem;
