import React, { useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ko from "date-fns/locale/ko";
registerLocale("ko", ko); // ✅ 한국어 로케일 등록

const HomeHeaderLeft = ({
  currentMonth,
  onMonthChange,
}) => {
  const [showPicker, setShowPicker] = useState(false);

  const year = currentMonth?.getFullYear?.() ?? new Date().getFullYear();

  const month = ((currentMonth?.getMonth?.() ?? new Date().getMonth()) + 1)
    .toString()
    .padStart(2, "0");

  const handleDateChange = (date) => {
    onMonthChange?.(date);
    setShowPicker(false);
  };

  return (
    <div className="col-6 mt-2">
      <div className="d-flex align-items-center justify-content-start mt-2">
        <div className="col-auto">
          <span
            style={{
              fontWeight: "bold",
              fontSize: "1rem",
              margin: "0 8px",
              cursor: "pointer",
            }}
            onClick={() => setShowPicker(!showPicker)}
          >
            {year}년 {month}월
            
          </span>
        </div>
      </div>

      {showPicker && (
        <div
          className="position-absolute"
          style={{
            zIndex: 1000        
          }}
        >
          <DatePicker
            locale="ko"
            selected={currentMonth}
            onChange={handleDateChange}
            dateFormat="yyyy년 MM월"
            showMonthYearPicker
            inline
            formatMonthYear={(locale, date) =>
              `${date.getFullYear()}년 ${(date.getMonth() + 1)
                .toString()
                .padStart(2, "0")}월`
            }
            formatMonth={(locale, date) => {
              const formatted = `${(date.getMonth() + 1)
                .toString()
                .padStart(2, "0")}월`;
              return formatted;
            }}
          />
        </div>
      )}
    </div>
  );
};

export default HomeHeaderLeft;
