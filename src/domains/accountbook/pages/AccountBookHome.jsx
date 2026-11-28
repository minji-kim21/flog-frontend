import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import dayjs from "dayjs";
import useAccountbookService from "../service/accountbookService.js";

import TopNavigation from "../../../commons/components/TopNavigation.jsx";
import BottomNavigation from "../../../commons/components/BottomNavigation.jsx";
import HomeHeaderLeft from "../components/accountBookHome/HomeHeaderLeft.jsx";
import HomeHeaderRight from "../components/accountBookHome/HomeHeaderRight.jsx";
import HomeSummaryCard from "../components/accountBookHome/HomeSummaryCard.jsx";
import AccountBookPage from "../components/accountBookHome/AccountBookPage.jsx";
import { getBudgetGoalForMonth } from "../components/services/budgetService.js";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../redux/authSlice.js";
import SessionTimeoutModal from "../../exercise/components/commons/SessionTimeoutModal.jsx";

export default function AccountBookHome() {
  const navigate = useNavigate();
  // 1. '선택된 날짜'와 '보이는 월'을 제어하는 단일 상태로 통합합니다.
  // 이렇게 하면 두 상태가 엇갈려 발생하는 시각적 오류를 근본적으로 해결할 수 있습니다.
  const [activeDate, setActiveDate] = useState(new Date());
  const [summary, setSummary] = useState({ income: 0, expense: 0 });
  const [monthlyData, setMonthlyData] = useState([]); // 월별 데이터로 변경
  const [budgetGoal, setBudgetGoal] = useState(0);
  const [loading, setLoading] = useState(true);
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

  // accountbook service 사용
  const { searchTransactions } = useAccountbookService(); // getTransactionsByDate 대신 searchTransactions 사용

  useEffect(() => {
    if (!checkAuthToken()) return;

    // 백엔드 API를 호출하여 해당 월의 데이터를 가져옵니다.
    const fetchData = async () => {
      try {
        setLoading(true);
        const startDate = dayjs(activeDate).startOf('month').format("YYYY-MM-DD");
        const endDate = dayjs(activeDate).endOf('month').format("YYYY-MM-DD");
        
        // 현재 월 거래 데이터
        // 현재 월의 거래 내역 조회 (백엔드에서 모든 반복 거래가 이미 생성됨)
        const currentMonthTransactions = await searchTransactions({
          startDate,
          endDate,
          memo: ""
        });
        
        const safeCurrentTransactions = Array.isArray(currentMonthTransactions) ? currentMonthTransactions : [];

        // 클라이언트 측에서 반복 거래를 생성합니다.
        const allTransactions = [];
        const recurringTransactions = safeCurrentTransactions.filter(tx => tx.isRecurring);
        const nonRecurringTransactions = safeCurrentTransactions.filter(tx => !tx.isRecurring);

        recurringTransactions.forEach(tx => {
          let current = dayjs(tx.date);
          const end = dayjs(endDate);

          // 첫 번째 거래는 항상 포함
          allTransactions.push({
            ...tx,
            id: `${tx.id}-${current.format('YYYY-MM-DD')}` // 고유 ID 생성
          });

          while (current.isBefore(end)) {
            switch (tx.recurrenceType) {
              case 'DAILY':
                current = current.add(1, 'day');
                break;
              case 'WEEKLY':
                current = current.add(1, 'week');
                break;
              case 'MONTHLY':
                current = current.add(1, 'month');
                break;
              case 'YEARLY':
                current = current.add(1, 'year');
                break;
              default:
                current = end; // 무한 루프 방지
                break;
            }

            if (current.isBefore(end) || current.isSame(end)) {
              allTransactions.push({
                ...tx,
                date: current.format('YYYY-MM-DD'),
                id: `${tx.id}-${current.format('YYYY-MM-DD')}` // 고유 ID 생성
              });
            }
          }
        });

        allTransactions.push(...nonRecurringTransactions);

        // 날짜별로 거래를 그룹화하고 요약 계산
        const groupedByDate = {};
        let totalIncome = 0;
        let totalExpense = 0;

        allTransactions.forEach(transaction => {
          const dateStr = dayjs(transaction.date).format("YYYY-MM-DD");
          const type = (transaction.type || transaction.transactionType || '').toLowerCase();
          const amount = parseFloat(transaction.amount) || 0;
          
          if (!groupedByDate[dateStr]) {
            groupedByDate[dateStr] = {
              date: dateStr,
              transactions: [],
              summary: { income: 0, expense: 0 }
            };
          }
          
          groupedByDate[dateStr].transactions.push(transaction);
          groupedByDate[dateStr].summary[type] += amount;
          
          if (type === 'income') totalIncome += amount;
          if (type === 'expense') totalExpense += amount;
        });

        // 배열로 변환
        const monthlyDataArray = Object.values(groupedByDate);
        
        setSummary({ income: totalIncome, expense: totalExpense });
        setMonthlyData(monthlyDataArray);

        // Fetch budget goal here
        const budget = await getBudgetGoalForMonth(activeDate); // Await the call
        console.log("Fetched budget from server:", budget); // Add this log
        setBudgetGoal(budget); // Set the resolved value
        console.log("budgetGoal state after set:", budget); // Add this log

      } catch (error) {
        if (error.response?.status === 401) {
            setIsModalOpen(true);
        } else {
            message.error("데이터를 불러오는데 실패했습니다.");
        }
        // 에러 발생 시 상태를 초기화하거나 사용자에게 알림을 표시할 수 있습니다.
        setSummary({ income: 0, expense: 0 });
        setMonthlyData([]);
        setBudgetGoal(0); // Also reset budget goal on error
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // activeDate의 연도나 월이 바뀔 때만 이 효과를 실행합니다.
    }, [activeDate, searchTransactions]);

  // 2. 날짜를 클릭하거나 달력의 월을 넘길 때 호출될 단일 핸들러입니다.
  const handleDateChange = (newDate) => {
    setActiveDate(newDate);
  };

  return (
    <>
      <div className="container">
        <TopNavigation />
        {/* --- Header Section --- */}
        <div className="row align-items-center">
          <HomeHeaderLeft currentMonth={activeDate} onMonthChange={handleDateChange} />
          <HomeHeaderRight selectedDate={activeDate} />
        </div>

        {/* --- Summary Card Section --- */}
        <HomeSummaryCard summary={summary} budgetGoal={budgetGoal} />

        {/* --- Calendar and Transaction List Section --- */}
        <AccountBookPage
          selectedDate={activeDate}
          currentMonth={activeDate}
          onDateSelect={handleDateChange}
          onActiveStartDateChange={({ activeStartDate }) => handleDateChange(activeStartDate)}
          data={monthlyData}
        />
        <BottomNavigation />
      </div>
      <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
    </>
  );
}