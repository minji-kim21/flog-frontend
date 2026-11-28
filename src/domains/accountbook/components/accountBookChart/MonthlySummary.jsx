const MonthlySummary = ({ income = 0, expense = 0 }) => {
  const formatAmount = (amount) => {
    if (amount >= 100000000) {
      return (amount / 100000000).toFixed(2) + "억";
    }
    return amount.toLocaleString("ko-KR") + "원";
  };

  return (
    <div className="row text-center py-3 border-bottom">
      <div className="col">
        <div className="text-secondary small" >총 입금</div>
        <div className="fw-bold fs-5">
          {formatAmount(income)}
        </div>
      </div>
      <div className="col">
        <div className="text-secondary small">총 지출</div>
        <div className="fw-bold fs-5">
          {formatAmount(expense)}
        </div>
      </div>
    </div>
  );
};

export default MonthlySummary;