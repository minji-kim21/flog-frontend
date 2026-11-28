import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import "./css/SearchTransactionList.css";
import { getCategoryIcon } from "../services/categoryIcons";

const SearchTransactionList = ({ transactions }) => {
  if (transactions.length === 0) {
    return <div className="text-muted mt-3">검색된 내역이 없습니다.</div>;
  }

  const formatDate = (dateString) => {
    if (!dateString) return '';
    // 2025-08-05T00:00:00 또는 2025-08-05 형식을 25-08-05로 변환
    const date = new Date(dateString);
    const year = date.getFullYear().toString().slice(-2); // 뒤의 2자리만
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="mt-0">
      {transactions.map((item) => (
        <Link to={`/accountbook/edit/${item.id}`} key={item.id} className="text-decoration-none text-inherit">
          <div className="py-2 px-2 search-transaction-item">
            <div className="row align-items-center">
              <div className="col-auto d-flex align-items-center gap-2">
                <span className="text-muted" style={{ fontSize: "0.75rem" }}>{formatDate(item.date)}</span>
                {/* 홈 화면의 TransactionItem과 동일한 스타일을 적용합니다. */}
                <div className="search-icon-container">
                  {React.createElement(getCategoryIcon(item.categoryIcon), { width: 18, height: 18, color: 'rgb(105, 105, 105)' })}
                </div>
              </div>
              <div className="col">
                <div className="memo">{item.memo}</div>
              </div>
              <div className="col-auto text-end">
                <span className={`amount ${item.type.toLowerCase()}`}>
                  {item.type.toLowerCase() === "income" ? "+" : "-"}
                  {item.amount.toLocaleString()}원
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

SearchTransactionList.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      memo: PropTypes.string,
      amount: PropTypes.number,
      type: PropTypes.oneOf(["income", "expense"]),
      date: PropTypes.string,
      categoryName: PropTypes.string,
      categoryIcon: PropTypes.string,
      categoryColor: PropTypes.string,
    })
  ).isRequired,
};

export default SearchTransactionList;