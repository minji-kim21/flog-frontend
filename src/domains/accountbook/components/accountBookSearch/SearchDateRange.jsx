import React, { useState } from "react";
import "../accountBookSearch/css/SearchDateRange.css";
import SvgCalendar from "../../../../commons/icons/Calendar";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ko } from 'date-fns/locale';

const SearchDateRange = ({ dateRange, setDateRange }) => {
  return (
    <div className="search-date-range">
      <div className="row align-items-center mb-3 gap-2">
        <div className="col-auto">
          <SvgCalendar width={20} height={20} />
        </div>
        <div className="col text-center">
          <DatePicker
            selected={dateRange.start}
            onChange={(date) => setDateRange({ ...dateRange, start: date })}
            dateFormat="yyyy년 MM월 dd일"
            locale={ko}
            className="start-date"
            popperPlacement="bottom-start"
          />
        </div>
        <div className="col text-center">
          <DatePicker
            selected={dateRange.end}
            onChange={(date) => setDateRange({ ...dateRange, end: date })}
            dateFormat="yyyy년 MM월 dd일"
            locale={ko}
            className="end-date"
            popperPlacement="bottom-end"
          />
        </div>
      </div>
    </div>
  );
};

export default SearchDateRange;
