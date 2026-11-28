// src/exercise/components/OffcanvasDateTime.jsx
import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../../css/ExerciseRecord.css'; // 기존 CSS 파일을 계속 사용
import ko from 'date-fns/locale/ko';

export default function OffcanvasDateTime({ logDate, logTime, handleLogDateChange, handleLogTimeChange }) {

    // 날짜 포맷팅 함수
    const formatDate = (dateObj) => {
        if (!dateObj) return '';
        return dateObj.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).replace(/\. /g, '-').replace(/\.$/, '');
    };

    // 시간 포맷팅 함수 (표시용)
    const formatTimeForDisplay = (timeString) => {
        if (!timeString) return '';
        const [hours, minutes] = timeString.split(':').map(Number);
        return `${hours}시 ${minutes}분`;
    };

    return (
        <div className="row">
            <div className="col ms-1 d-flex align-items-center">
                <span><i className="fa-regular fa-calendar me-2"></i></span>
                <DatePicker
                    selected={logDate}
                    onChange={handleLogDateChange}
                    dateFormat="yyyy-MM-dd"
                    locale={ko}
                    customInput={
                        <span className="date-time-display ex-border-zero">
                            {formatDate(logDate)}
                        </span>
                    }
                    wrapperClassName="exercise-record-datepicker-wrapper"
                />
            </div>
            <div className="col d-flex align-items-center">
                <span><i className="fa-regular fa-clock me-2"></i></span>
                <DatePicker
                    selected={(() => {
                        const datePart = new Date(logDate);
                        const [hours, minutes] = logTime.split(':').map(Number);
                        datePart.setHours(hours);
                        datePart.setMinutes(minutes);
                        return datePart;
                    })()}
                    onChange={handleLogTimeChange}
                    showTimeSelect
                    showTimeSelectOnly
                    dateFormat="HH시 mm분"
                    timeFormat="HH시 mm분"
                    timeIntervals={5}
                    locale={ko}
                    timeCaption="시간"
                    customInput={
                        <span className="date-time-display ex-border-zero">
                            {formatTimeForDisplay(logTime)}
                        </span>
                    }
                    wrapperClassName="exercise-record-datepicker-wrapper"
                />
            </div>
        </div>
    );
}