import { useState, useEffect } from "react";
import TopNavigation from "../../../commons/components/TopNavigation";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import { schCategoryService } from "../services/schCategoryService";
import '../css/SchCategoryPage.css';

export default function SchCategoryPage() {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [newCategoryColor, setNewCategoryColor] = useState("#28a745");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const userId = 1;

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const response = await schCategoryService.getCategories(userId);
      if (response.result && Array.isArray(response.result)) {
        setCategories(response.result);
      } else {
        console.error('Unexpected response format:', response);
        setCategories([]);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const addCategory = async () => {
    if (!newCategory.trim()) {
      alert('카테고리 이름을 입력해주세요.');
      return;
    }

    if (categories.some(cat => cat.categoryName.toLowerCase() === newCategory.trim().toLowerCase())) {
      alert('이미 존재하는 카테고리입니다.');
      return;
    }

    try {
      setSaving(true);
      const categoryData = {
        categoryName: newCategory.trim(),
        color: newCategoryColor
      };

      const response = await schCategoryService.createCategory(userId, categoryData);
      
      if (response.result === 'success' || response.success) {
        setNewCategory("");
        setNewCategoryColor("#28a745");
        loadCategories();
        alert('카테고리가 성공적으로 추가되었습니다!');
      } else {
        alert('카테고리 추가에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error creating category:', error);
      alert(`카테고리 추가 중 오류가 발생했습니다: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const deleteCategory = async (categoryToDelete) => {
    if (!window.confirm(`"${categoryToDelete.categoryName}" 카테고리를 삭제하시겠습니까?`)) {
      return;
    }

    try {
      const response = await schCategoryService.deleteCategory(userId, categoryToDelete.categoryId);
      
      if (response.result === 'success') {
        loadCategories();
      } else {
        alert('카테고리 삭제에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('카테고리 삭제 중 오류가 발생했습니다.');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addCategory();
    }
  };

  return (
    <div className="sch-category-page">
      <TopNavigation />
      <div className="sch-category-page__content">
        <h1 className="sch-category-page__title">카테고리 관리</h1>
        
        <div className="sch-category-page__add-section">
          <div className="sch-category-page__input-group">
            <input
              type="text"
              className="sch-category-page__input"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="새 카테고리 이름"
              aria-label="새 카테고리 이름 입력"
              disabled={saving}
            />
            <input
              type="color"
              className="sch-category-page__color-input"
              value={newCategoryColor}
              onChange={(e) => setNewCategoryColor(e.target.value)}
              title="카테고리 색상 선택"
              disabled={saving}
            />
          </div>
        </div>

        <div className="sch-category-page__actions">
          <button
            className="sch-category-page__action-button"
            onClick={addCategory}
            disabled={!newCategory.trim() || saving}
          >
            {saving ? '추가 중...' : '추가'}
          </button>
          <button
            className="sch-category-page__action-button"
            onClick={loadCategories}
            disabled={loading}
          >
            새로고침
          </button>
        </div>

        <div className="sch-category-page__list-section">
          {loading ? (
            <div className="sch-category-page__loading">
              카테고리를 불러오는 중...
            </div>
          ) : categories.length === 0 ? (
            <div className="sch-category-page__empty">
              아직 추가된 카테고리가 없습니다.
            </div>
          ) : (
            <ul className="sch-category-page__list">
              {categories.map((category) => (
                <li key={category.categoryId} className="sch-category-page__item">
                  <div className="sch-category-page__item-content">
                    <div 
                      className="sch-category-page__color-indicator"
                      style={{ backgroundColor: category.color || category.colorCode }}
                    ></div>
                    <span 
                      className="sch-category-page__item-name"
                      style={{ fontSize: '1.5rem' }} // Adjust font size to match calendar date
                    >
                      {category.categoryName}
                    </span>
                  </div>
                  <button
                    className="sch-category-page__delete-button"
                    onClick={() => deleteCategory(category)}
                    aria-label={`${category.categoryName} 카테고리 삭제`}
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
}
