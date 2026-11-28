import { useEffect, useState } from "react";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import useCalorieService from "../services/calorieService";
import useAuthCheck from "../components/AuthCheck";
import { MdAdd } from "react-icons/md";
import FoodModal from "../components/FoodModal";
import GoalCalorieModal from "../components/GoalCalorieModal";
import { useNavigate } from "react-router-dom";
import { set } from "date-fns";
import { ca } from "date-fns/locale";

export default function MainPage() {
    const { getCalories, getGoalCalorie, getFoodListByMealId } = useCalorieService();
    const [calorieData, setCalorieData] = useState([]);
    const [foodModalIsOpen, setFoodModalIsOpen] = useState(false);
    const [GoalModalIsOpen, setGoalModalIsOpen] = useState(false);
    const [mealId, setmealId] = useState(null);
    const [selectedType, setSelectedType] = useState(null);
    const today = new Date();
    const formattedDate = `${today.getFullYear()}. ${today.getMonth() + 1}. ${today.getDate()}`;
    const [goalCalorie, setGoalCalorie] = useState(0);
    const navigate = useNavigate();
    const [foodList, setFoodList] = useState({});
    const [calorieId, setCalorieId] = useState(null);

    useAuthCheck();

    const handleClickCalendar = () => navigate("/meal/calendar");
    const handleClickMap = () => navigate("/meal/map");
    const handleClickGroup = () => navigate("/meal/group");

    const fetchCalories = async () => {
        try {
            const data = await getCalories();
            setCalorieId(data[0].calorieId || null);
            const foodData = {};
            for (let item of data) {
                const foods = await getFoodListByMealId(item.mealId);
                foodData[item.mealId] = foods;
            }
            setCalorieData(data);
            setFoodList(foodData);
        } catch (error) {
            console.error("칼로리 데이터를 가져오는 중 오류 발생:", error);
        }
    };

    const fetchGoalCalorie = async () => {
        try {
            const result = await getGoalCalorie();
            if (typeof result === "number") {
                setGoalCalorie(result);
            }
        } catch (error) {
            console.error("목표 칼로리 데이터를 가져오는 중 오류 발생:", error);
        }
    };

    useEffect(() => {
        fetchCalories();
        fetchGoalCalorie();
    }, []);

    const totalCalorie = calorieData.reduce((acc, cur) => acc + cur.totalCalorie, 0);
    const remainingCalorie = goalCalorie - totalCalorie;

    return (
        <div className="container">
            <TopNavigation />
            <div
                style={{
                    maxWidth: "425px",
                    margin: "0 auto",
                    padding: "16px",
                    fontFamily: "'Pretendard', sans-serif",
                    // backgroundColor: "#f9fafb",
                    minHeight: "100vh"
                }}
            >
                {/* 날짜 & 목표 */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "16px"
                    }}
                >
                    <h5 style={{ margin: 0, fontSize: "16px", fontWeight: "600" }}>{formattedDate}</h5>
                    <div
                        title="목표 칼로리 설정"
                        onClick={() => setGoalModalIsOpen(true)}
                        style={{
                            background: "#fff3e0",
                            color: "#ff9800",
                            padding: "4px 10px",
                            borderRadius: "16px",
                            fontWeight: "600",
                            cursor: "pointer",
                            fontSize: "14px",
                            border: "1px solid transparent",
                            transition: "all 0.2s"
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#ffe0b2";
                            e.currentTarget.style.border = "1px solid #ff9800";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "#fff3e0";
                            e.currentTarget.style.border = "1px solid transparent";
                        }}
                    >
                        🎯 {goalCalorie} kcal
                    </div>
                </div>

                {/* 끼니별 카드 → 하나로 통합, + 버튼 아래쪽 */}
                <div
                style={{
                    background: "white",
                    borderRadius: "12px",
                    padding: "14px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                    marginBottom: "12px",
                }}
                >
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {["아침", "점심", "저녁", "기타"].map((type) => {
                    const meal = calorieData.find((c) => c.type === type);
                    return (
                        <div
                        key={type}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            borderBottom: "1px solid #f0f0f0",
                            paddingBottom: "8px",
                            cursor: "pointer",
                        }}
                        onClick={() => {
                            if (meal) {
                            setFoodModalIsOpen(true);
                            setmealId(meal.mealId);
                            setSelectedType(meal.type);
                            }
                        }}
                        >
                        <div>
                            <span style={{ fontSize: "14px", fontWeight: "600" }}>
                            {type} : {meal ? meal.totalCalorie : 0} kcal
                            </span>
                            <div
                            style={{
                                marginTop: "4px",
                                fontSize: "12px",
                                color: "#666",
                            }}
                            >
                            {meal && foodList[meal.mealId]?.length > 0 ? (
                                foodList[meal.mealId].map((food, i) => (
                                <div key={i}>
                                    • {food.name} ({food.calorie} kcal)
                                </div>
                                ))
                            ) : (
                                <div style={{ color: "#aaa" }}>아직 등록된 음식이 없어요</div>
                            )}
                            </div>
                        </div>
                        </div>
                    );
                    })}
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "12px" }}>
                    <div
                        onClick={() => {
                            setFoodModalIsOpen(true);
                            setmealId(null); // mealId는 아직 없음
                            setSelectedType(null); // 드롭박스에서 선택하도록
                        }}
                        style={{
                            background: "#ff9800",
                            color: "white",
                            borderRadius: "50%",
                            padding: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                        }}
                    >
                        <MdAdd size={20} />
                    </div>
                </div>
                </div>



                {/* 합계 */}
                <div
                    style={{
                        background: "#e3f2fd",
                        borderRadius: "12px",
                        padding: "12px 16px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        color: "#1976d2",
                        fontWeight: "bold"
                    }}
                >
                    <span>합계</span>
                    <strong>{totalCalorie} kcal</strong>
                </div>

                {/* 남은 칼로리 안내 */}
                <div style={{ marginTop: "16px", fontSize: "14px", color: "#333" }}>
                    {remainingCalorie >= 0 ? (
                        <>
                            앞으로 <strong>{remainingCalorie} kcal</strong> 더 먹을 수 있어요
                        </>
                    ) : (
                        <>
                            오늘은 <strong>{Math.abs(remainingCalorie)} kcal</strong> 초과해서 먹었어요...
                        </>
                    )}
                </div>

                {/* 배너 */}
                {[
                    {
                        icon: "📅",
                        title: "나의 식사 기록 확인하기",
                        desc: "나의 식사 내역과 칼로리를 확인해보세요",
                        onClick: handleClickCalendar
                    },
                    {
                        icon: "🍽️",
                        title: "오늘의 추천 식당",
                        desc: "리뷰가 좋은 근처 맛집을 소개해요!",
                        onClick: handleClickMap
                    },
                    {
                        icon: "👥",
                        title: "같이 식사할 모임 찾기",
                        desc: "취향 맞는 사람들과 식사를 함께해요!",
                        onClick: handleClickGroup
                    }
                ].map((b, i) => (
                    <div
                        key={i}
                        style={{
                            background: "white",
                            borderRadius: "12px",
                            padding: "14px",
                            display: "flex",
                            alignItems: "center",
                            gap: "14px",
                            marginTop: i === 0 ? "16px" : "12px",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            cursor: "pointer",
                            transition: "transform 0.15s"
                        }}
                        onClick={b.onClick}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
                    >
                        <div style={{ fontSize: "24px" }}>{b.icon}</div>
                        <div>
                            <div style={{ fontWeight: "600", fontSize: "15px" }}>{b.title}</div>
                            <p style={{ margin: 0, fontSize: "13px", color: "#666" }}>{b.desc}</p>
                        </div>
                    </div>
                ))}

                <BottomNavigation />

                {/* 모달 */}
                <FoodModal
                    isOpen={foodModalIsOpen}
                    onClose={() => {
                        setFoodModalIsOpen(false);
                        fetchCalories();
                    }}
                    mealId={mealId}
                    selectedType={selectedType}
                    calorieId={calorieId}
                />

                <GoalCalorieModal
                    isOpen={GoalModalIsOpen}
                    onClose={() => {
                        setGoalModalIsOpen(false);
                        fetchGoalCalorie();
                    }}
                />
            </div>
        </div>
    );
}
