import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ko } from "date-fns/locale";
import { forwardRef } from "react";
import dayjs from "dayjs";
import SvgDown from "../../../../commons/icons/Down";

const CustomMonthInput = forwardRef(({ value, onClick }, ref) => (
    <button
    type="button"
    className="border-0 bg-transparent fw-bold d-flex align-items-center gap-1"
    onClick={onClick}
    ref={ref}
    style={{color: "rgb(105, 105, 105)"}}
  >
       {value}
    <SvgDown width="1.2em" height="1.2em" color="rgb(105, 105, 105)" />
  </button>
));
CustomMonthInput.displayName = "CustomMonthInput";

const MonthSelector = ({ selectedMonth, onChange }) => {

  return (
    <div>
      <DatePicker
        selected={selectedMonth.toDate()}
        onChange={(date) => {
          onChange(dayjs(date));
        }}
        dateFormat="yyyy년 MM월"
        showMonthYearPicker
        showFullMonthYearPicker
        locale={ko}
        customInput={<CustomMonthInput />}
      />
    </div>
  );
};

export default MonthSelector;