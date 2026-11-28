import SvgFlog from "../../../../commons/icons/Flog";
import MonthlyBudgetGoalSetting from "../accountBookSetting/MonthlyBudgetGoalSetting";


const HomeSummaryCard = ({ summary = { income: 0, expense: 0 }, budgetGoal = 0 }) => {
  const { income, expense } = summary;
  const balance = income - expense;
  return (
    <div className="d-flex justify-content-center mt-2">
      <div
        className="row p-2 rounded"
        style={{
          backgroundColor: "#f5f5f5",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <div className="col-6">
          <div className="row mb-1">
            <div
              className="col-4 text-secondary"
              style={{ fontSize: "0.7rem" }}
            >
              입금
            </div>
            <div
              className="col-8 text-end text-dark"
              style={{ fontSize: "0.7rem" }}
            >
              +{income.toLocaleString()}원
            </div>
          </div>
          <div className="row mb-1">
            <div
              className="col-4 text-secondary"
              style={{ fontSize: "0.7rem" }}
            >
              지출
            </div>
            <div
              className="col-8 text-end text-nowrap text-dark"
              style={{ fontSize: "0.7rem" }}
            >
              - {expense.toLocaleString()}원
            </div>
          </div>
          <div className="row">
            <div
              className="col-4 text-secondary"
              style={{ fontSize: "0.7rem" }}
            >
              잔액
            </div>
            <div
              className="col-8 text-end fw-bold text-dark"
              style={{ fontSize: "0.7rem" }}
            >
              {balance >= 0 ? '+' : ''}{balance.toLocaleString()}원
            </div>
          </div>
        </div>
        <div className="col-6">
          <MonthlyBudgetGoalSetting goalAmount={budgetGoal} currentAmount={balance} editable={false} />
        </div>
      </div>
    </div>
  );
};

export default HomeSummaryCard;
