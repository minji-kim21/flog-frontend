import React from 'react';
import DatePicker from 'react-datepicker';
import PropTypes from 'prop-types';
import SvgCalendar from '../../../../commons/icons/Calendar';
import '../accountBookEdit/css/DateEditor.css';
import 'react-datepicker/dist/react-datepicker.css';
import { ko } from 'date-fns/locale';

const DateEditor = ({ date, onChange }) => {
  return (
    <div className="row align-items-center mb-3 date-editor mt-3">
      <div className="col-auto">
        <SvgCalendar width={20} height={20} />
      </div>
      <div className="col">
        <DatePicker
          className="custom-date-input"
          selected={date}
          onChange={onChange}
          dateFormat="yyyy년 MM월 dd일"
          locale={ko}
          popperPlacement="bottom-start"
        />
      </div>
    </div>
  );
};

DateEditor.propTypes = {
  date: PropTypes.instanceOf(Date),
  onChange: PropTypes.func.isRequired,
};

export default DateEditor;