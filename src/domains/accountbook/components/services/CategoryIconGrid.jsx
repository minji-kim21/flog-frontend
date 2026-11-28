import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import useAccountbookService from '../../service/accountbookService.js';
import './CategoryIconGrid.css';
import { getCategoryIcon } from './categoryIcons';

const CategoryIconItem = ({ category, isSelected, onSelect }) => {
    const categoryName = category.name || category.categoryName;
    const IconComponent = getCategoryIcon(category.icon);
    return (
        <div
            className={`category-icon-item ${isSelected ? 'selected' : ''}`}
            onClick={() => onSelect(category)} // 카테고리 객체 전체를 전달
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelect(category)} // 카테고리 객체 전체를 전달
        >
            <div className="icon-wrapper">
                <IconComponent width={32} height={32} color="rgb(105, 105, 105)" />
            </div>
            <span className="category-icon-name">{categoryName}</span>
        </div>
    );
};

CategoryIconItem.propTypes = {
    category: PropTypes.shape({
        name: PropTypes.string,
        categoryName: PropTypes.string,
        icon: PropTypes.string,
        color: PropTypes.string,
    }).isRequired,
    isSelected: PropTypes.bool.isRequired,
    onSelect: PropTypes.func.isRequired,
};

const CategoryIconGrid = ({ categories: propCategories, selectedCategoryId, onSelect, columns = 4, type = 'expense' }) => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { getCategories } = useAccountbookService();

    useEffect(() => {
        // If categories are provided as props, use them
        if (propCategories && propCategories.length > 0) {
            setCategories(propCategories);
            setLoading(false);
            return;
        }

        // Otherwise, fetch categories from API
        const fetchCategories = async () => {
            try {
                const response = await getCategories(type);
                console.log('CategoryIconGrid API response:', response);
                // Handle the response structure from backend
                const data = response?.categories || response?.result || response?.data || response;
                setCategories(Array.isArray(data) ? data : []);
            } catch (err) {
                setError('데이터를 불러오는 데 실패했습니다.');
                console.error('CategoryIconGrid API error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, [type, propCategories, getCategories]);

    const gridStyle = {
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
    };

    if (loading) return <div>로딩 중...</div>;
    if (error) return <div>에러: {error}</div>;
    if (!categories || categories.length === 0) return <div>카테고리가 없습니다.</div>;

    return (
        <div className="category-icon-grid" style={gridStyle}>
            {categories
                .filter(category => (category.name || category.categoryName) !== '미분류')
                .map((category) => (
                <CategoryIconItem
                    key={category.id || category.categoryId} // Handle different field names
                    category={category}
                    isSelected={(category.id || category.categoryId) === selectedCategoryId}
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
};

CategoryIconGrid.propTypes = {
    categories: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number,
        categoryId: PropTypes.number,
        name: PropTypes.string,
        categoryName: PropTypes.string,
        icon: PropTypes.string,
        color: PropTypes.string,
    })),
    selectedCategoryId: PropTypes.number,
    onSelect: PropTypes.func.isRequired,
    columns: PropTypes.number,
    type: PropTypes.oneOf(['income', 'expense']),
};

export default CategoryIconGrid;