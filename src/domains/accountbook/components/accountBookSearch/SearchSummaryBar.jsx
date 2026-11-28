import React from "react";
import { useEffect, useState } from "react";
import SvgMoney from "../../../../commons/icons/Money";
import "../accountBookSearch/css/SearchSummaryBar.css";

const SearchSummaryBar = ({ transactions = [] }) => {
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  useEffect(() => {
    const incomeSum = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expenseSum = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    setIncome(incomeSum);
    setExpense(expenseSum);
  }, [transactions]);

  return (
    <div className="row align-items-center mb-3 gap-2 search-summary-bar">
      <div className="col-auto">
        <SvgMoney width={20} height={20} />
      </div>

      <div className="col ps-2">
        <span>입금</span>
      </div>
      <div className="col-auto ps-0">
        <span className="text-end" style={{ color: 'rgba(3, 106, 196, 1)', fontWeight: 'bold' }}>+{income.toLocaleString()}원</span>
      </div>
      <div className="col ps-0">
        <span>지출</span>
      </div>
      <div className="col-auto ps-0 text-end">
        <span style={{ color: 'rgba(197, 24, 24, 1)', fontWeight: 'bold' }}>-{expense.toLocaleString()}원</span>
      </div>
    </div>
  );
};

export default SearchSummaryBar;

