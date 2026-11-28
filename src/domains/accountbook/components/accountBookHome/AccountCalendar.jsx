import React from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import "../accountBookHome/css/AccountCalendar.css";
import { useHolidayData } from "../../hook/useHolidayData";

const AccountCalendar = ({ data = [], onDateSelect, currentMonth, selectedDate, onActiveStartDateChange }) => {
  const year = currentMonth.getFullYear();
  const holidays = useHolidayData(year);

  const formatDate = (date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <div className="account-calendar">
      <Calendar
        activeStartDate={currentMonth}
        onActiveStartDateChange={onActiveStartDateChange}
        onChange={onDateSelect}
        value={selectedDate}
        locale="ko-KR"
        calendarType="gregory"
        prev2Label={null}
        next2Label={null}
        tileClassName={({ date, view }) => {
          if (view !== 'month') return null;

          const classNames = [];

          if (date.getMonth() === currentMonth.getMonth()) {
            const day = date.getDay();
            const dateStr = formatDate(date);
            if (holidays.includes(dateStr)) classNames.push('holiday');
            if (day === 0) classNames.push('sunday');
            if (day === 6) classNames.push('saturday');
          }

          return classNames;
        }}
        tileContent={({ date, view }) => {
          if (view === 'month') {
            const dateStr = formatDate(date);
            const matched = data.find(item => item.date === dateStr);
            const isHoliday = holidays.includes(dateStr);
            const isNeighboringMonth = date.getMonth() !== currentMonth.getMonth();

            return (
              <div className="tile-wrapper" style={{ textAlign: 'center' }}>
                <span className={`tile-day ${isHoliday ? "holiday" : ""} ${isNeighboringMonth ? "neighboring" : ""}`}>
                  {date.getDate()}
                </span>
                {matched && matched.summary && !isNeighboringMonth && (
                  <div className="tile-amounts">
                    {matched.summary.income > 0 && (
                      <div className="tile-income">
                        +{matched.summary.income.toLocaleString()}
                      </div>
                    )}
                    {matched.summary.expense > 0 && (
                      <div className="tile-expense">
                        -{matched.summary.expense.toLocaleString()}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          }
          return null;
        }}
        formatDay={() => ""}
      />
    </div>
  );
};

export default AccountCalendar;