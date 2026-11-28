import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import useAccountbookService from "../service/accountbookService.js";
import TopNavigation from "../../../commons/components/TopNavigation.jsx";
import BottomNavigation from "../../../commons/components/BottomNavigation.jsx";
import SearchTab from "../components/accountBookSearch/SearchTab.jsx";
import SearchBar from "../components/accountBookSearch/SearchBar.jsx";
import SearchSummaryBar from "../components/accountBookSearch/SearchSummaryBar.jsx";
import SearchDateRange from "../components/accountBookSearch/SearchDateRange.jsx";
import SearchTransactionList from "../components/accountBookSearch/SearchTransactionList.jsx";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../redux/authSlice.js";
import SessionTimeoutModal from "../../exercise/components/commons/SessionTimeoutModal.jsx";

export default function AccountSearchPage() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [transactions, setTransactions] = useState([]);
  const { searchTransactions } = useAccountbookService();
  const today = new Date();
  const [dateRange, setDateRange] = useState({
    start: new Date(today.getFullYear(), today.getMonth(), today.getDate()), // 오늘 날짜
    end: new Date(today.getFullYear(), today.getMonth(), today.getDate()), // 오늘 날짜
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const dispatch = useDispatch();

  const handleModalClose = () => {
    dispatch(logoutAction());
    navigate("/");
  };

  // 토큰 검증 함수
  const checkAuthToken = () => {
    const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
    if (!token) {
      setIsModalOpen(true);
      return false;
    }
    return true;
  };

  useEffect(() => {
    // 토큰 검증
    if (!checkAuthToken()) {
      return;
    }

    async function fetchTransactions() {
      try {
        // 로컬 시간대를 고려한 날짜 포맷팅 함수
        const formatDateForAPI = (date) => {
          const year = date.getFullYear();
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const day = date.getDate().toString().padStart(2, '0');
          return `${year}-${month}-${day}`;
        };

        // 백엔드 검색 API를 사용하여 필요한 데이터만 가져옵니다.
        const params = {
          memo: keyword,
          startDate: formatDateForAPI(dateRange.start),
          endDate: formatDateForAPI(dateRange.end),
        };
        console.log("Searching transactions with params:", params);
        const responseData = await searchTransactions(params);
        console.log("Search results:", responseData);
        setTransactions(Array.isArray(responseData) ? responseData : []);
      } catch (e) {
        console.error("Error fetching search results:", e);
        if (e.message === "로그인이 필요합니다.") {
          setIsModalOpen(true);
        } else {
          message.error("검색 결과를 불러오는데 실패했습니다.");
        }
        setTransactions([]);
      }
    }
    fetchTransactions();
  }, [keyword, dateRange, searchTransactions]); // 검색어 또는 날짜 범위가 변경될 때마다 API를 다시 호출합니다.

  return (
    <>
      <div className="container">
        <TopNavigation />
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingBottom: "4rem"}}>
          {/* 서치탭 */}
          <SearchTab />
          {/* 서치탭 끝 */}

          {/* 서치바 */}
          <SearchBar keyword={keyword} onChange={setKeyword} />
          {/* 서치바 끝 */}

          {/* 3. API로부터 받은 결과를 요약 바와 리스트에 전달하여 화면에 표시합니다. */}
          <SearchSummaryBar transactions={transactions} />
          {/* 검색결과요약 끝*/}

          {/* 날짜설정 */}
          <SearchDateRange dateRange={dateRange} setDateRange={setDateRange} />
          {/* 날짜설정 끝 */}

          <hr />
          {/* 검색결과 */}
          <SearchTransactionList transactions={transactions} />
          {/* 검색결과 끝 */}
        </div>
        <BottomNavigation />
      </div>
      <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
    </>
  );
}
