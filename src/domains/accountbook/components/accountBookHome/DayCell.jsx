import React from 'react';
import '../accountBookHome/css/DayCell.css';

const DayCell = ({
  date,             // Date 객체
  isCurrentMonth,   // 현재 월에 포함되는지 (다음달/이전달 날짜 여부 표시용)
  isToday,          // 오늘 여부
  totalAmount,      // 해당 날짜의 총 지출 or 수입 금액
  onClick,          // 클릭 핸들러
}) => {
  return (
    <div
      className={`day-cell 
        ${isToday ? 'today' : ''} 
        ${!isCurrentMonth ? 'disabled' : ''}`}
      onClick={() => onClick?.(date)}
    >
      <div className="day-number">{date.getDate()}</div>
      {totalAmount !== undefined && (
        <div className="day-amount">{totalAmount.toLocaleString()}원</div>
      )}
    </div>
  );
};

export default DayCell;