import { useState, useEffect, useMemo } from 'react';
import { message, Modal as AntModal } from 'antd';
import apiClient from '../../../../commons/config/apiClient';
import CategoryTabs from './CategoryTabs';
import CategoryList from './CategoryList';
import CategoryEditModal from './CategoryEditModal';

const CategorySetting = () => {
  const [categories, setCategories] = useState({ income: [], expense: [] });
  const [activeTab, setActiveTab] = useState('income');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null); // null: 추가, object: 수정

  // 모달에 전달할 아이콘 목록을 useMemo를 사용해 한 번만 계산합니다.
  const availableIcons = useMemo(() => {
      const expenseIcons = (categories.expense || []).map(c => c.icon);
      const incomeIcons = (categories.income || []).map(c => c.icon);
      return [...new Set([...expenseIcons, ...incomeIcons])];
  }, [categories]);

  const fetchCategories = async () => {
      try {
          const res = await apiClient.get("/accountbook/categories");
          console.log('CategorySetting - API response:', res);
          
          // 응답 구조가 { income: [...], expense: [...] } 또는 { result: { income: [...], expense: [...] } }일 수 있음
          let income = [], expense = [];
          if (res.income && res.expense) {
              income = res.income;
              expense = res.expense;
          } else if (res.result && res.result.income && res.result.expense) {
              income = res.result.income;
              expense = res.result.expense;
          }
          setCategories({ income, expense });
      } catch (e) {
          console.error('CategorySetting - API error:', e);
          message.error("카테고리 정보를 불러오는 데 실패했습니다.");
          setCategories({ income: [], expense: [] });
      }
  };

  useEffect(() => {
      fetchCategories();
  }, []);

  const handleAdd = () => {
      setEditingCategory(null);
      setIsModalOpen(true);
  };

  const handleEdit = (categoryId) => {
      const categoryToEdit = categories[activeTab].find(cat => cat.id === categoryId);
      setEditingCategory(categoryToEdit);
      setIsModalOpen(true);
  };

  const handleDelete = async (categoryId) => {
      const categoryToDelete = categories[activeTab].find(cat => cat.id === categoryId);
      
      // 기본 카테고리 삭제 방지
      if (categoryToDelete?.isDefault) {
          message.error('기본 카테고리는 삭제할 수 없습니다.');
          return;
      }

      AntModal.confirm({
          title: '정말 삭제하시겠습니까?',
          content: '삭제된 카테고리는 복구할 수 없습니다.',
          okText: '삭제',
          cancelText: '취소',
          onOk: async () => {
              try {
                  await apiClient.delete(`/accountbook/categories/${categoryId}?type=${activeTab}`);
                  message.success('카테고리가 삭제되었습니다.');
                  fetchCategories(); // 목록을 다시 불러와 화면을 갱신합니다.
              } catch (error) {
                  message.error('카테고리 삭제에 실패했습니다.');
                  console.error("Delete category error:", error);
              }
          }
      });
  };

  const handleSave = async (categoryData) => {
      try {
          const payload = { ...categoryData, type: activeTab };
          if (categoryData.id) { // 수정 모드
              await apiClient.put('/accountbook/categories', payload);
              message.success('카테고리가 수정되었습니다.');
          } else { // 추가 모드
              await apiClient.post('/accountbook/categories', payload);
              message.success('새 카테고리가 추가되었습니다.');
          }
          setIsModalOpen(false);
          fetchCategories(); // 목록을 다시 불러와 화면을 갱신합니다.
      } catch (error) {
          message.error('카테고리 저장에 실패했습니다.');
          console.error("Save category error:", error);
      }
  };

  return (
    <div>
      <CategoryTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <CategoryList 
        categories={categories[activeTab]} 
        onAdd={handleAdd} 
        onEdit={handleEdit} 
        onDelete={handleDelete} 
      />
      {isModalOpen && (
          <CategoryEditModal
              visible={isModalOpen}
              onCancel={() => setIsModalOpen(false)}
              onSave={handleSave}
              initialValues={editingCategory}
              availableIcons={availableIcons}
              activeTab={activeTab}
          />
      )}
    </div>
  );
};

export default CategorySetting;
