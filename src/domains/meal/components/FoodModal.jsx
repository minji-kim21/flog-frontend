import React, { useEffect, useState } from 'react';
import { Modal, Button, message, Select } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import useCalorieService from '../services/calorieService';
import FoodForm from './FoodForm';
import '../css/default.css';
import '../css/modal.css';

const { Option } = Select;

export default function FoodModal({ isOpen, onClose, mealId: propMealId, selectedType: propSelectedType, calorieId = null }) {
  const { insertFood, updateFood, deleteFood, getFoodListByMealId, getMealIdByCalorieId } = useCalorieService();

  const [foodList, setFoodList] = useState([]);
  const [editingFood, setEditingFood] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [currentMealId, setCurrentMealId] = useState(propMealId);
  const [selectedType, setSelectedType] = useState(propSelectedType || null);

  // 음식 리스트 조회
  const fetchFoodList = async (mealId) => {
    if (!mealId) {
      setFoodList([]);
      return;
    }
    try {
      const result = await getFoodListByMealId(mealId);
      setFoodList(result);
    } catch (error) {
      console.error('음식 목록 조회 실패:', error);
    }
  };

  // 드롭박스 선택 변경
  const handleTypeChange = async (type) => {
    setSelectedType(type);
    if (calorieId != null) {
      try {
        const id = await getMealIdByCalorieId(calorieId, type);
        setCurrentMealId(id);
        fetchFoodList(id);
      } catch (error) {
        console.error('MealId 조회 실패:', error);
      }
    }
  };

  // 모달 열릴 때 초기 설정
  useEffect(() => {
    if (!isOpen) return;

    const init = async () => {
      if (propMealId) {
        setCurrentMealId(propMealId);
        setSelectedType(propSelectedType);
        fetchFoodList(propMealId);
      } else {
        setCurrentMealId(null);
        setSelectedType(null);
        setFoodList([]);
      }
    };

    init();
  }, [isOpen, propMealId, propSelectedType]);

  const handleClose = () => {
    setShowForm(false);
    setEditingFood(null);
    onClose();
  };

  const handleSubmit = async ({ name, calorie, foodId: id }) => {
    if (!currentMealId) return;
    try {
      if (id) {
        await updateFood(id, currentMealId, name, calorie);
        message.success('음식이 수정되었습니다.');
      } else {
        await insertFood(currentMealId, name, calorie);
        message.success('음식이 추가되었습니다.');
      }
      fetchFoodList(currentMealId);
      setShowForm(false);
      setEditingFood(null);
    } catch (error) {
      message.error('저장 실패');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteFood(id);
      message.success('음식이 삭제되었습니다.');
      fetchFoodList(currentMealId);
    } catch (error) {
      message.error('삭제 실패');
    }
  };

  return (
    <Modal
      title={`${selectedType || '식사'} - 음식 리스트`}
      open={isOpen}
      onCancel={handleClose}
      footer={null}
      centered
      zIndex={1050}
      className="m-modal"
    >
      {/* 드롭박스 */}
      <Select
        placeholder="해당되는 식사를 골라주세요"
        value={selectedType}
        onChange={handleTypeChange}
        style={{ width: '100%', marginBottom: '12px' }}
      >
        <Option value="아침">아침</Option>
        <Option value="점심">점심</Option>
        <Option value="저녁">저녁</Option>
        <Option value="기타">기타</Option>
      </Select>

      {/* 음식 리스트 */}
      {foodList.length > 0 ? (
        <ul className="m-food-list">
          {foodList.map((food, idx) => (
            <li key={food.id} className="m-food-item">
              <span>
                {idx + 1}. <strong>{food.name}</strong> - {food.calorie} kcal
              </span>
              <span>
                <EditOutlined
                  style={{ marginRight: '12px', color: '#1890ff', cursor: 'pointer' }}
                  onClick={() => {
                    setEditingFood(food);
                    setShowForm(true);
                  }}
                />
                <DeleteOutlined
                  style={{ color: '#ff4d4f', cursor: 'pointer' }}
                  onClick={() => handleDelete(food.id)}
                />
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div style={{ textAlign: 'center', color: '#aaa', marginBottom: '12px' }}>
          음식이 없습니다.
        </div>
      )}

      {/* 버튼 or 폼 */}
      {!showForm ? (
        <Button
          icon={<PlusOutlined />}
          type="dashed"
          block
          onClick={() => {
            if (!currentMealId) {
              message.warning('먼저 끼니를 선택해주세요.');
              return;
            }
            setEditingFood(null);
            setShowForm(true);
          }}
        >
          음식 추가
        </Button>
      ) : (
        <FoodForm
          foodId={editingFood?.id}
          initialName={editingFood?.name}
          initialCalorie={editingFood?.calorie}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingFood(null);
          }}
        />
      )}
    </Modal>
  );
}
