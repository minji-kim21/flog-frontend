import React from "react";
import Calendar from "../../../../commons/icons/Calendar";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../accountBookInsert/css/DataInputBox.css";
import { ko } from 'date-fns/locale';

const DataInputBox = ({ date, onChange }) => {
  const parsedDate = date ? new Date(date) : null;

  return (
    <div className="row align-items-center mb-2 gap-2 data-input-box">
      <div className="col-auto">
        <Calendar width={20} height={20} />
      </div>
      <div className="col">
        <DatePicker
          selected={parsedDate}
          onChange={(dateObj) => {
            if (dateObj) {
              const formatted = dateObj.toISOString().split("T")[0];
              onChange(formatted);
            }
          }}
          dateFormat="yyyy년 MM월 dd일" // 날짜 형식을 더 읽기 쉽게 변경
          className="form-control text-start no-border-datepicker" // 커스텀 클래스 추가
          locale={ko}
        />
      </div>
    </div>
  );
};

export default DataInputBox;