import React from 'react';
import PropTypes from 'prop-types';
import '../../css/SchCalendarHeader.css';

const SchCalendarHeader = ({ selectedDate, onDateChange, currentView, onViewChange }) => {
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = date.toLocaleDateString('ko-KR', { month: 'long' });
    return { year, month };
  };

  const { year, month } = formatDate(selectedDate);

  const navigateDate = (direction) => {
    const newDate = new Date(selectedDate);
    
    switch (currentView) {
      case 'day':
        newDate.setDate(newDate.getDate() + direction);
        break;
      case 'week':
        newDate.setDate(newDate.getDate() + (direction * 7));
        break;
      case 'month':
        newDate.setMonth(newDate.getMonth() + direction);
        break;
    }
    
    onDateChange(newDate);
  };

  const goToToday = () => {
    onDateChange(new Date());
  };

  return (
    <div className="sch-calendar-header">
      <div className="sch-calendar-header__navigation">
        <button 
          className="sch-calendar-header__nav-button"
          onClick={() => navigateDate(-1)}
          aria-label="이전"
        >
          ‹
        </button>
        
        <div className="sch-calendar-header__date-display">
          <span className="sch-calendar-header__year-text">{year}년</span>
          <h2 className="sch-calendar-header__month-text">{month}</h2>
        </div>
        
        <button 
          className="sch-calendar-header__nav-button"
          onClick={() => navigateDate(1)}
          aria-label="다음"
        >
          ›
        </button>
      </div>

      <div className="sch-calendar-header__controls">
        <button 
          className="sch-calendar-header__today-button"
          onClick={goToToday}
        >
          오늘
        </button>
        
        <div className="sch-calendar-header__view-buttons">
          {['day', 'week', 'month'].map((view) => (
            <button
              key={view}
              className={`sch-calendar-header__view-button ${
                currentView === view ? 'sch-calendar-header__view-button--active' : ''
              }`}
              onClick={() => onViewChange(view)}
            >
              {view === 'day' ? '일' : view === 'week' ? '주' : '월'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

SchCalendarHeader.propTypes = {
  selectedDate: PropTypes.instanceOf(Date).isRequired,
  onDateChange: PropTypes.func.isRequired,
  currentView: PropTypes.oneOf(['day', 'week', 'month']).isRequired,
  onViewChange: PropTypes.func.isRequired,
};

export default SchCalendarHeader;