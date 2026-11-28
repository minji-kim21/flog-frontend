import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Modal } from 'antd';
import './css/CategoryEditor.css';
import { getCategoryIcon } from '../services/categoryIcons';
import CategoryIconGrid from '../services/CategoryIconGrid';

const CategoryEditor = ({ categories, selectedCategoryId, transactionType, onSelect }) => {
  // categories가 배열인지 확인하고, 아니면 빈 배열로 설정
  const categoryList = Array.isArray(categories) ? categories : [];
  
  // 현재 선택된 카테고리의 전체 객체를 찾습니다.
  const currentCategoryObject = categoryList.find(cat => cat.id === selectedCategoryId);
  const IconComponent = getCategoryIcon(currentCategoryObject?.icon || 'money');

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectCategory = (categoryId) => {
    onSelect(categoryId);
    setIsModalOpen(false); // 선택 후 모달 닫기
  };

  return (
    <>
      {/* 현재 선택된 카테고리를 보여주며, 클릭 시 모달을 엽니다. */}
      <div
        className="row align-items-center category-editor-trigger mb-3"
        onClick={() => setIsModalOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setIsModalOpen(true)}
      >
        <div className="col-auto">
          <IconComponent width={25} height={25} color="rgb(105, 105, 105)" />
        </div>
        <div className="col">
          <span className="category-name">{currentCategoryObject?.name || '카테고리 선택'}</span>
        </div>
      </div>

      {/* 카테고리 선택 모달 */}
      <Modal
        title="카테고리 선택"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null} // 확인/취소 버튼이 필요 없으므로 제거합니다.
        centered
      >
        <CategoryIconGrid
          categories={categoryList}
          selectedCategoryId={selectedCategoryId}
          onSelect={handleSelectCategory}
          columns={3} // 모달 창에서는 3열로 표시하여 레이아웃 깨짐을 방지합니다.
        />
      </Modal>
    </>
  );
};

CategoryEditor.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.shape({ 
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired
  })).isRequired,
  selectedCategoryId: PropTypes.number,
  transactionType: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default CategoryEditor;