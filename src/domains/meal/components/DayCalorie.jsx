import { useEffect, useState } from "react";
import useCalorieService from "../services/calorieService";
import { MdEdit, MdDelete, MdAdd } from "react-icons/md";
import FoodForm from "./FoodForm";

export default function DayCalorie({ selectedDate }) {
  const {
    findfoodListByDate,
    insertFood,
    updateFood,
    deleteFood,
    findGoalCalorieByDate,
  } = useCalorieService();

  const [foodList, setFoodList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [addingType, setAddingType] = useState(null);
  const [goalCalorie, setGoalCalorie] = useState(1800);

  const formatDate = (date) => {
    if (!date) return "";
    return typeof date === "string" ? date : date.toISOString().split("T")[0];
  };

  const fetchData = async () => {
    if (!selectedDate) return;
    try {
      const dateStr = formatDate(selectedDate);
      const [data, goal] = await Promise.all([
        findfoodListByDate(dateStr),
        findGoalCalorieByDate(dateStr),
      ]);
      setFoodList(data);
      setGoalCalorie(goal);
      cancelEdit();
      cancelAdd();
    } catch (err) {
      console.error("데이터 로딩 실패:", err);
      setFoodList([]);
      setGoalCalorie(1800);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  const typeOrder = ["아침", "점심", "저녁", "기타"];

  // type별 음식 그룹화 및 mealId 매핑
  const grouped = {};
  const mealIdMap = {};

  typeOrder.forEach((type) => {
    const items = foodList.filter((item) => item.type === type);
    grouped[type] = items;

    const mealItem = items.find(
      (item) => item.meal_id != null && item.meal_id !== ""
    );
    if (mealItem) {
      mealIdMap[type] = mealItem.meal_id;
    }
  });

  // 편집 시작: editingId를 food_id로 설정
  const handleEditStart = (item) => {
    setEditingId(item.food_id);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleEditSubmit = async (values) => {
    try {
      // foodList에서 food_id로 찾아 meal_id를 얻음
      const target = foodList.find((f) => f.food_id === values.foodId);
      if (!target) throw new Error("수정 대상 음식이 없습니다.");
      await updateFood(
        values.foodId,
        target.meal_id,
        values.name.trim(),
        Number(values.calorie)
      );
      await fetchData();
    } catch (error) {
      console.error("수정 실패:", error);
    } finally {
      cancelEdit();
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;
    try {
      await deleteFood(id);
      await fetchData();
    } catch (error) {
      console.error("삭제 실패:", error);
    }
  };

  const handleAddStart = (type) => {
    setAddingType(type);
  };

  const cancelAdd = () => {
    setAddingType(null);
  };

  const handleAddSubmit = async (values) => {
    try {
      const mealId = mealIdMap[values.type];
      if (!mealId) {
        alert("해당 타입의 식사가 존재하지 않아 추가할 수 없습니다.");
        return;
      }
      await insertFood(mealId, values.name.trim(), Number(values.calorie));
      await fetchData();
    } catch (error) {
      console.error("추가 실패:", error);
    } finally {
      cancelAdd();
    }
  };

  return (
    <div className="mt-4 px-3">
      <h5 className="fw-bold mb-3">🍽 음식 기록</h5>
      <div className="text-secondary mb-3" style={{ fontSize: "14px" }}>
        날짜: <strong>{formatDate(selectedDate)}</strong>
      </div>

      {typeOrder.map((type) => {
        // food_id가 있는 것만 음식으로 간주
        const foods = (grouped[type] || []).filter((item) => item.food_id != null);
        const totalCal = foods.reduce((sum, item) => sum + (item.calorie || 0), 0);
        const hasMeal = mealIdMap[type] != null && mealIdMap[type] !== "";

        return (
          <div key={type} className="mb-4">
            <div
              className="d-flex justify-content-between align-items-center"
              style={{ fontWeight: "bold", color: "#00A651", fontSize: "16px" }}
            >
              <span className="d-flex align-items-center gap-2">
                {type}
                {hasMeal && (
                  <MdAdd
                    size={20}
                    style={{ cursor: "pointer", color: "#00A651" }}
                    title={`${type}에 음식 추가`}
                    onClick={() => handleAddStart(type)}
                  />
                )}
              </span>
              <span className="text-dark" style={{ fontSize: "14px" }}>
                총 {totalCal} kcal
              </span>
            </div>

            <div className="mt-2 d-flex flex-column gap-2">
              {foods.length === 0 && <span className="text-muted">음식이 없습니다.</span>}

              {foods.map((item) => (
                <div
                  key={item.food_id}
                  className="rounded shadow-sm px-3 py-2 bg-light d-flex justify-content-between align-items-center"
                  style={{ fontSize: "14px" }}
                >
                  {editingId === item.food_id ? (
                    <FoodForm
                      initialName={item.name}
                      initialCalorie={item.calorie}
                      foodId={item.food_id}
                      onSubmit={handleEditSubmit}
                      onCancel={cancelEdit}
                    />
                  ) : (
                    <>
                      <span>{item.name}</span>
                      <div
                        style={{ display: "flex", alignItems: "center", gap: "12px" }}
                      >
                        <span style={{ minWidth: "60px", textAlign: "right" }}>
                          {item.calorie} kcal
                        </span>
                        <button
                          onClick={() => handleEditStart(item)}
                          style={{
                            border: "none",
                            background: "transparent",
                            cursor: "pointer",
                            color: "#00A651",
                            padding: 0,
                          }}
                          aria-label="Edit Food"
                        >
                          <MdEdit size={20} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.food_id)}
                          style={{
                            border: "none",
                            background: "transparent",
                            cursor: "pointer",
                            color: "#f44336",
                            padding: 0,
                          }}
                          aria-label="Delete Food"
                        >
                          <MdDelete size={20} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}

              {addingType === type && hasMeal && (
                <FoodForm
                  initialName=""
                  initialCalorie=""
                  foodId={null}
                  onSubmit={(values) => handleAddSubmit({ ...values, type })}
                  onCancel={cancelAdd}
                />
              )}
            </div>
          </div>
        );
      })}

      <div className="mt-4 text-center">
        {foodList.length > 0 && (
          <span className="fw-bold">
            {(() => {
              const total = foodList.reduce(
                (sum, cur) => sum + (cur.calorie || 0),
                0
              );
              const diff = goalCalorie - total;
              if (diff > 0) return `✅ ${diff} kcal 덜 먹었어요!`;
              if (diff < 0) return `⚠️ ${Math.abs(diff)} kcal 초과했어요.`;
              return "🎯 목표 칼로리를 정확히 맞췄어요!";
            })()}
          </span>
        )}
      </div>
    </div>
  );
}
