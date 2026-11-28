import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import CategoryItem from './CategoryItem';
import '../accountBookSetting/css/CategoryList.css';


const CategoryList = ({ categories, onEdit, onDelete, onAdd }) => {
  const containerRef = useRef(null);

  return (
    <div className="category-list-container" ref={containerRef}>
      <ul className="category-list">
        {categories
        .filter(category => category.name !== '미분류')
        .map((category) => (
          <CategoryItem
            key={category.id}
            category={category}
            onEdit={() => onEdit(category.id)}
            onDelete={() => onDelete(category.id)}
            isDeletable={!category.isDefault}
          />
        ))}
      </ul>
    </div>
  );
};

CategoryList.propTypes = {
    categories: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    })).isRequired,
    onEdit: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    onAdd: PropTypes.func.isRequired,
};

export default CategoryList;
