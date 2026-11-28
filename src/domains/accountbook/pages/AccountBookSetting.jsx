import { useEffect, useMemo, useState } from "react";
import { calculateAchievementRate } from "../components/services/budgetUtils";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import HomeHeaderLeft from "../components/accountBookHome/HomeHeaderLeft.jsx";
import SettingTab from "../components/accountBookSetting/SettingTab";
import BudgetLiquidFillChart from "../components/accountBookSetting/BudgetLiquidFillChart";
import MonthlyBudgetGoalSetting from "../components/accountBookSetting/MonthlyBudgetGoalSetting";
import { getBudgetGoalForMonth } from "../components/services/budgetService.js";
import CategorySetting from "../components/accountBookSetting/CategorySetting"; // 카테고리 설정 컴포넌트 import
import { getMonthlySummary } from "../service/summaryService";
import { formatDate } from "../utils/dateUtils";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutAction } from "../../../redux/authSlice.js";
import SessionTimeoutModal from "../../exercise/components/commons/SessionTimeoutModal.jsx";

export default function AccountBookSetting() {
    const [activeTab, setActiveTab] = useState('budget'); // 현재 활성화된 탭 상태
    const [goalAmount, setGoalAmount] = useState(0);
    // 목표를 설정할 월을 상태로 관리하여 변경할 수 있도록 합니다.
    const [targetMonth, setTargetMonth] = useState(new Date());
    const [summary, setSummary] = useState({ income: 0, expense: 0 });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleModalClose = () => {
        dispatch(logoutAction());
        navigate('/');
    };

    const checkAuthToken = () => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (!token) {
            setIsModalOpen(true);
            return false;
        }
        return true;
    };

    useEffect(() => {
        if (!checkAuthToken()) return;

        const fetchMonthlyData = async () => {
            try {
                const month = formatDate(targetMonth, 'YYYY-MM');
                const savedGoal = await getBudgetGoalForMonth(targetMonth);
                setGoalAmount(savedGoal);

                const summaryData = await getMonthlySummary(month);
                
                if (summaryData && summaryData.length > 0) {
                    const totalIncome = summaryData.reduce((acc, cur) => acc + cur.totalIncome, 0);
                    const totalExpense = summaryData.reduce((acc, cur) => acc + cur.totalExpense, 0);
                    setSummary({ income: totalIncome, expense: totalExpense });
                } else {
                    setSummary({ income: 0, expense: 0 });
                }
            } catch (error) {
                if (error.response && error.response.status === 401) {
                    setIsModalOpen(true);
                } else {
                    console.error(error);
                }
            }
        };

        fetchMonthlyData();
    }, [targetMonth]);

    // summary가 변경될 때만 balance를 다시 계산합니다.
    const balance = useMemo(() => {
        const calculatedBalance = summary.income - summary.expense;
        return calculatedBalance;
    }, [summary]);

    // balance 또는 goalAmount가 변경될 때만 achievementRate를 다시 계산합니다.
    const achievementRate = useMemo(() => {
        const rate = calculateAchievementRate(balance, goalAmount);
        return rate;
    }, [balance, goalAmount]);

    return (
        <>
            <div className="container">
                <TopNavigation />

                {/* 설정 상단 탭 */}
                <SettingTab activeTab={activeTab} onTabClick={setActiveTab} />
                {/* 설정 상단 탭 끝 */}

                {activeTab === 'budget' ? (
                    <>
                        {/* 목표 설정 월 변경 */}
                        <div className="row justify-content-start my-3">
                            <HomeHeaderLeft currentMonth={targetMonth} onMonthChange={setTargetMonth} />
                        </div>
                        {/* 목표 설정 월 변경 끝 */}

                        {/* 월목표예산설정 */}
                        <MonthlyBudgetGoalSetting
                            goalAmount={goalAmount}
                            onGoalChange={setGoalAmount}
                            editable={true}
                            targetMonth={targetMonth}
                        />
                        {/* 월목표예산설정 끝 */}

                        {/* 달성률 수위도 차트 */}
                        <BudgetLiquidFillChart rate={achievementRate} balance={balance} />
                    </>
                ) : (
                    <CategorySetting />
                )}

                <BottomNavigation />
            </div>
            <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
        </>
    )
}