import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { message, Spin } from "antd";
import useAccountbookService from "../service/accountbookService.js";
import CategoryTabSelector from "../components/accountBookInsert/CategoryTabSelector.jsx";
import MemoInput from "../components/accountBookInsert/MemoInput.jsx";
import CategoryIconGrid from "../components/services/CategoryIconGrid.jsx";
import RecurrenceEditor from "../components/accountBookEdit/RecurrenceEditor";
import TopNavigation from "../../../commons/components/TopNavigation.jsx";
import BottomNavigation from "../../../commons/components/BottomNavigation.jsx";
import AmountInput from "../components/accountBookInsert/AmountInput.jsx";
import DataInputBox from "../components/accountBookInsert/DataInputBox.jsx";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../redux/authSlice.js";
import SessionTimeoutModal from "../../exercise/components/commons/SessionTimeoutModal.jsx";

// 반복 설정 변환 함수들
const recurrenceKorToEng = {
  "반복없음": "NONE",
  "매주": "WEEKLY", 
  "매월": "MONTHLY",
  "매년": "YEARLY"
};

export default function AccountInsertPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCategories, saveTransaction } = useAccountbookService();
  
  const [type, setType] = useState("income");
  const [date, setDate] = useState(() => {
    return location.state?.date || location.state?.selectedDate || new Date().toISOString().split("T")[0];
  });
  const [amount, setAmount] = useState(location.state?.totalAmount?.toString() || "");
  const [memo, setMemo] = useState(() => {
    const storeName = location.state?.storeName;
    const ocrItems = location.state?.items;

    if (storeName && ocrItems && ocrItems.length > 0) {
      const firstItemName = ocrItems[0].name;
      return `${storeName} - ${firstItemName}`;
    } else if (storeName) {
      return storeName;
    }
    return "";
  });
  const [recurrence, setRecurrence] = useState("반복없음"); // 반복 설정 추가
  const [recurrenceCount, setRecurrenceCount] = useState(null); // 반복 횟수 추가
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [incomeCategories, setIncomeCategories] = useState([]);
  const [expenseCategories, setExpenseCategories] = useState([]);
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

  useEffect(() => {
    if (!checkAuthToken()) return;

    const fetchCategories = async () => {
      try {
        const response = await getCategories();
        
        // 백엔드에서 {income: [...], expense: [...]} 형태로 응답
        if (response && response.income && response.expense) {
          setIncomeCategories(response.income);
          setExpenseCategories(response.expense);
          
          // Set default category based on type
          const categories = type === 'income' ? response.income : response.expense;
          if (categories.length > 0 && !selectedCategory) {
            setSelectedCategory(categories[0]);
          }
        } else {
          setIncomeCategories([]);
          setExpenseCategories([]);
        }
      } catch (error) {
        if (error.response?.status === 401) {
            setIsModalOpen(true);
        } else {
            message.error("카테고리를 불러오는데 실패했습니다.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [type, getCategories]);

  const categories = type === "income" ? incomeCategories : expenseCategories;

  const handleSaveTransaction = async (category) => {
    if (!checkAuthToken()) return;
    // 1. 유효성 검사: 금액이 입력되었는지 확인합니다.
    if (!amount || parseFloat(amount) <= 0) {
      message.error("금액을 입력해주세요.");
      return;
    }

    // 2. 백엔드로 전송할 데이터 객체를 생성합니다.
    const categoryId = category.id; // 백엔드 카테고리 DTO의 id 필드 사용
    const newTransaction = {
      type: type.toUpperCase(), // 'INCOME' 또는 'EXPENSE'
      date: `${date}T00:00:00`, // LocalDateTime 형식으로 변환
      amount: parseFloat(amount),
      memo,
      recurrenceType: recurrenceKorToEng[recurrence] || 'NONE',
      recurrenceCount: recurrenceCount,
      // 타입에 따라 올바른 카테고리 ID 필드 설정
      ...(type === 'income' ? { incomeCategoryId: categoryId } : { expenseCategoryId: categoryId })
    };

    try {
      // 3. accountbookService를 사용하여 백엔드에 데이터를 전송합니다.
      await saveTransaction(newTransaction);
      message.success("내역이 저장되었습니다!");
      
      // 4. 저장 후, 해당 내역이 포함된 월의 가계부 홈으로 이동합니다.
      navigate('/accountbook', { replace: true, state: { newDate: newTransaction.date } });
    } catch (error) {
        if (error.response?.status === 401) {
            setIsModalOpen(true);
        } else {
            message.error("내역 저장에 실패했습니다.");
        }
    }
  };

  if (loading) {
    return <Spin tip="카테고리 로딩 중..." fullscreen />;
  }

  return (
    <>
        <div className="container">
        {/* <TopNavigation /> */}
        <div className="row" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <CategoryTabSelector type={type} onChange={setType} />
            <DataInputBox date={date} onChange={setDate} />
            <AmountInput amount={amount} onChange={setAmount} />
            <MemoInput memo={memo} onChange={setMemo} />
            
            {/* 반복 설정 */}
            <RecurrenceEditor
            value={recurrence}
            onChange={setRecurrence}
            recurrenceCount={recurrenceCount}
            onRecurrenceCountChange={setRecurrenceCount}
            />
            
            <CategoryIconGrid
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={handleSaveTransaction}
            />
        </div>
        <BottomNavigation />
        </div>
        <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
    </>
  );
};
