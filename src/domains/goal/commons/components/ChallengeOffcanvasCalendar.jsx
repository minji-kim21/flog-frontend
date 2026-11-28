import { useState, useMemo } from 'react';
import '../css/ChallengeOffcanvasCalendar.css';

export default function OffcanvasChallenge({ isOpen, participationInfo, onClose }) {
    if (!isOpen) return null;

    const [showTooltip, setShowTooltip] = useState(false);

    const getTodayKorea = () => {
        const now = new Date();
        const koreaTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
        return new Date(koreaTime.getFullYear(), koreaTime.getMonth(), koreaTime.getDate());
    };

    const today = getTodayKorea();
    const startDate = new Date(participationInfo.startDate);
    const endDate = new Date(participationInfo.endDate);
    const resultDate = new Date(endDate.getTime() + 24 * 60 * 60 * 1000);

    const [currentMonth, setCurrentMonth] = useState(new Date(startDate.getFullYear(), startDate.getMonth(), 1));

    const calendarData = useMemo(() => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startCalendar = new Date(firstDay);
        const dayOfWeek = firstDay.getDay();
        startCalendar.setDate(firstDay.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
        const endCalendar = new Date(lastDay);
        const lastDayOfWeek = lastDay.getDay();
        endCalendar.setDate(lastDay.getDate() + (lastDayOfWeek === 0 ? 0 : 7 - lastDayOfWeek));
        const dates = [];
        const current = new Date(startCalendar);

        while (current <= endCalendar) {
            dates.push(new Date(current));
            current.setDate(current.getDate() + 1);
        }

        return dates;
    }, [currentMonth]);

const getCellClasses = (date) => {
    const isToday = date.toDateString() === today.toDateString();
    const isStartDate = date.toDateString() === startDate.toDateString();
    const isEndDate = date.toDateString() === endDate.toDateString();
    const isResultDate = date.toDateString() === resultDate.toDateString();
    const isInRange = date >= startDate && date <= endDate;
    const isCurrentMonth = date.getMonth() === currentMonth.getMonth();

    let classes = ['calendar-cell'];

    if (!isCurrentMonth) classes.push('other-month');
    if (isInRange) classes.push('in-range');
    
    // 시작일이 우선순위를 가지도록 수정
    if (isStartDate) {
        classes.push('start-date');
    } else if (isEndDate) {
        classes.push('end-date');
    } else if (isToday) {
        classes.push('today');
    }
    
    if (isResultDate) classes.push('result-date');

    return classes.join(' ');
};

    // const getCellClasses = (date) => {
    //     const isToday = date.toDateString() === today.toDateString();
    //     const isStartDate = date.toDateString() === startDate.toDateString();
    //     const isEndDate = date.toDateString() === endDate.toDateString();
    //     const isResultDate = date.toDateString() === resultDate.toDateString();
    //     const isInRange = date >= startDate && date <= endDate;
    //     const isCurrentMonth = date.getMonth() === currentMonth.getMonth();


    //     let classes = ['calendar-cell'];

    //     if (!isCurrentMonth) classes.push('other-month');
    //     if (isInRange) classes.push('in-range');
    //     if (isStartDate) classes.push('start-date');
    //     if (isEndDate) classes.push('end-date');
    //     if (isToday) classes.push('today');
    //     if (isResultDate) classes.push('result-date');
    //     // let classes = ['calendar-cell'];

    //     // if (!isCurrentMonth) classes.push('other-month');
    //     // if (isToday) classes.push('today');
    //     // else if (isStartDate) classes.push('start-date');
    //     // else if (isEndDate) classes.push('end-date');
    //     // else if (isInRange) classes.push('in-range');

    //     if (isResultDate) classes.push('result-date');

    //     return classes.join(' ');
    // };

    const handleResultClick = (e) => {
        e.stopPropagation();
        setShowTooltip(true);
        setTimeout(() => setShowTooltip(false), 3000);
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            <div className="challenge-calendar-overlay" onClick={onClose}>
                <div className="challenge-calendar-modal" onClick={onClose}>
                    {/* <div className="calendar-header">
                        <h3>챌린지 인증 가능 기간</h3>
                        <button className="close-btn">✕</button>
                        
                    </div> */}
                    <div className="calendar-header">
                        <div className="calendar-header-row1">
                            <h3>챌린지 참여 기간</h3>
                            <button className="close-btn">✕</button>
                        </div>
                        <div className="calendar-header-row2 weekdays-row">
                            {['월', '화', '수', '목', '금', '토', '일'].map(day => (
                                <div key={day} className="weekday">{day}</div>
                            ))}
                        </div>
                    </div>


                    <div className="month-title">
                        {currentMonth.getFullYear()}년 {currentMonth.getMonth() + 1}월
                    </div>

                    {/* <div className="weekdays-header">
                        {['월', '화', '수', '목', '금', '토', '일'].map(day => (
                            <div key={day} className="weekday">{day}</div>
                        ))}
                    </div> */}

                    <div className="calendar-grid">
{calendarData.map((date, index) => {
    const isToday = date.toDateString() === today.toDateString();
    const isStart = date.toDateString() === startDate.toDateString();
    const isResult = date.toDateString() === resultDate.toDateString();

    return (
        <div
            key={index}
            className={getCellClasses(date)}
            onClick={isResult ? handleResultClick : undefined}
        >
            <span className="date-number">{date.getDate()}</span>
            {/* 시작일이 우선순위를 가지도록 수정 */}
            {isStart && <span className="cell-label">시작</span>}
            {!isStart && isToday && <span className="cell-label">오늘</span>}
            {isResult && (
                <span className="result-text">
                    결과발표&nbsp;<i className="bi bi-question-circle-fill"></i>
                </span>
            )}
        </div>
    );
})}                        
                        {/* {calendarData.map((date, index) => {
                            const isToday = date.toDateString() === today.toDateString();
                            const isStart = date.toDateString() === startDate.toDateString();
                            const isResult = date.toDateString() === resultDate.toDateString();

                            return (
                                <div
                                    key={index}
                                    className={getCellClasses(date)}
                                    onClick={isResult ? handleResultClick : undefined}
                                >
                                    <span className="date-number">{date.getDate()}</span>
                                    {isStart && <span className="cell-label">시작</span>}
                                    {isToday && <span className="cell-label">오늘</span>}
                                    {isResult && (
                                        <span className="result-text">
                                            결과발표&nbsp;<i className="bi bi-question-circle-fill"></i>
                                        </span>
                                    )}
                                </div>
                            );
                        })} */}
                    </div>

                    <div className="calendar-legend">
                        <div className="legend-item">
                            <div className="legend-dot start-dot"></div><span>시작일</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-dot range-dot"></div><span>챌린지 인증 가능</span>
                        </div>
                    </div>

                    {showTooltip && (
                        <div className="result-tooltip">
                            <div className="tooltip-bubble">
                                환급 받는 날✨<br />(오후 12시 30분)
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}