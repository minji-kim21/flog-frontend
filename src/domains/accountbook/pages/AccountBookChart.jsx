import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import dayjs from "dayjs";
import useAccountbookService from "../service/accountbookService.js";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import ChartTab from "../components/accountBookChart/ChartTab";
import MonthlySummary from "../components/accountBookChart/MonthlySummary";
import CategorySpendingSection from "../components/accountBookChart/CategorySpendingSection";
import MonthlyTrendChart from "../components/accountBookChart/MonthlyTrendChart";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../redux/authSlice.js";
import SessionTimeoutModal from "../../exercise/components/commons/SessionTimeoutModal.jsx";

export default function AccountBookChart() {
    const navigate = useNavigate();
    const [selectedMonth, setSelectedMonth] = useState(dayjs());
    const [summary, setSummary] = useState({ income: 0, expense: 0 });
    const [categorySpending, setCategorySpending] = useState([]);
    const [categoryIncome, setCategoryIncome] = useState([]);
    const [monthlyTrend, setMonthlyTrend] = useState([]);
    const { searchTransactions } = useAccountbookService();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const dispatch = useDispatch();

    const handleModalClose = () => {
        dispatch(logoutAction());
        navigate("/");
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

        async function fetchMonthlyData() {
            try {
                // 현재 월 데이터 가져오기 (백엔드에서 모든 반복 거래가 이미 생성됨)
                const startDate = selectedMonth.startOf('month').format('YYYY-MM-DD');
                const endDate = selectedMonth.endOf('month').format('YYYY-MM-DD');
                const currentMonthTransactions = await searchTransactions({
                    startDate, 
                    endDate, 
                    memo: ""
                }) || [];

                // 모든 거래는 실제 데이터베이스 레코드이므로 추가 처리 불필요
                const allTransactions = currentMonthTransactions;

                // 월 요약과 카테고리별 집계
                const { summary: summaryResult, incomeMap, expenseMap } = allTransactions.reduce((acc, t) => {
                    const type = (t.type || t.transactionType || '').toLowerCase();

                    if (type === "income") {
                        acc.summary.income += t.amount;
                        const cat = t.categoryName || "기타";
                        if (!acc.incomeMap[cat]) {
                            acc.incomeMap[cat] = {
                                category: cat,
                                amount: 0,
                                icon: t.categoryIcon || "money",
                                color: t.categoryColor || "#007bff"
                            };
                        }
                        acc.incomeMap[cat].amount += t.amount;
                    }
                    if (type === "expense") {
                        acc.summary.expense += t.amount;
                        const cat = t.categoryName || "기타";
                        if (!acc.expenseMap[cat]) {
                            acc.expenseMap[cat] = {
                                category: cat,
                                amount: 0,
                                icon: t.categoryIcon || "money",
                                color: t.categoryColor || "#dc3545"
                            };
                        }
                        acc.expenseMap[cat].amount += t.amount;
                    }
                    return acc;
                }, { summary: { income: 0, expense: 0 }, incomeMap: {}, expenseMap: {} });

                setSummary(summaryResult);
                setCategoryIncome(Object.values(incomeMap));
                setCategorySpending(Object.values(expenseMap));
                
                // 월별 추이 데이터 생성 (최근 6개월)
                await fetchMonthlyTrendData();
            } catch (e) {
                if (e.response?.status === 401) {
                    setIsModalOpen(true);
                } else {
                    message.error("차트 데이터를 불러오는데 실패했습니다.");
                }
                setSummary({ income: 0, expense: 0 });
                setCategoryIncome([]);
                setCategorySpending([]);
                setMonthlyTrend([]);
            }
        }

        async function fetchMonthlyTrendData() {
            try {
                const trendData = [];
                // 최근 6개월 데이터 가져오기
                for (let i = 5; i >= 0; i--) {
                    const monthDate = selectedMonth.subtract(i, 'month');
                    const startDate = monthDate.startOf('month').format('YYYY-MM-DD');
                    const endDate = monthDate.endOf('month').format('YYYY-MM-DD');

                    const monthTransactions = await searchTransactions({
                        startDate,
                        endDate,
                        memo: ""
                    }) || [];

                    const monthSummary = monthTransactions.reduce((acc, t) => {
                        const type = (t.type || t.transactionType || '').toLowerCase();
                        if (type === "income") acc.income += t.amount;
                        if (type === "expense") acc.expense += t.amount;
                        return acc;
                    }, { income: 0, expense: 0 });

                    trendData.push({
                        month: monthDate.format('YYYY-MM'),
                        income: monthSummary.income,
                        expense: monthSummary.expense
                    });
                }
                setMonthlyTrend(trendData);
            } catch (e) {
                if (e.response?.status === 401) {
                    setIsModalOpen(true);
                } else {
                    message.error("월별 추이 데이터를 불러오는데 실패했습니다.");
                }
                setMonthlyTrend([]);
            }
        }

        fetchMonthlyData();
    }, [selectedMonth, searchTransactions]);

    return (
        <>
            <div className="container">
                <TopNavigation />
                {/* 차트 상단 탭 */}
                <ChartTab selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} />
                {/* 차트 상단 탭 끝 */}

                {/* 월입출액 */}
                <MonthlySummary income={summary.income} expense={summary.expense} />
                {/* 월입출액끝 */}

                {/* 카테고리별 지출 차트 */}
                <CategorySpendingSection expenseData={categorySpending} incomeData={categoryIncome} />

                {/* 월별 추이 차트 */}
                <MonthlyTrendChart data={monthlyTrend} />

                <BottomNavigation />
            </div>
            <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
        </>
    )
}
