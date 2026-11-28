import React from 'react';
import PropTypes from 'prop-types';
import '../../css/SchCalendarWeekView.css';

const SchCalendarWeekView = ({ date, events, onTimeSlotClick }) => {
  const startOfWeek = new Date(date);
  const day = startOfWeek.getDay();
  startOfWeek.setDate(startOfWeek.getDate() - day);

  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(startOfWeek);
    day.setDate(startOfWeek.getDate() + i);
    weekDays.push(day);
  }

  // Add sample events for demonstration - only for current week in August 2025
  const sampleEvents = [
    {
      scheduleId: 1,
      title: '수학학원 보충',
      scheduleDate: new Date(2025, 7, 8), // August 8, 2025
      startTime: '09:00:00',
      category: '학습'
    },
    {
      scheduleId: 2,
      title: '민지 만나기',
      scheduleDate: new Date(2025, 7, 8), // August 8, 2025
      startTime: '14:00:00',
      category: '약속'
    },
    {
      scheduleId: 3,
      title: '똥이 산책시키기',
      scheduleDate: new Date(2025, 7, 10), // August 10, 2025
      startTime: '18:00:00',
      category: '일상'
    },
    {
      scheduleId: 4,
      title: '영어 과외',
      scheduleDate: new Date(2025, 7, 9), // August 9, 2025
      startTime: '10:00:00',
      category: '학습'
    },
    {
      scheduleId: 5,
      title: '점심약속',
      scheduleDate: new Date(2025, 7, 11), // August 11, 2025
      startTime: '12:00:00',
      category: '식사'
    }
  ];

  // Combine provided events with sample events (only show samples if no real events)
  const allEvents = events.length > 0 ? events : sampleEvents;

  const getCategoryColor = (category) => {
    const colors = {
      '학습': 'linear-gradient(135deg, #7ed321 0%, #8bc34a 100%)', // Green
      '약속': 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)', // Red
      '일상': 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)', // Teal
      '식사': 'linear-gradient(135deg, #feca57 0%, #ff9ff3 100%)', // Yellow-Pink
      '운동': 'linear-gradient(135deg, #3742fa 0%, #2f3542 100%)', // Blue-Dark
      '업무': 'linear-gradient(135deg, #a55eea 0%, #26de81 100%)', // Purple-Green
      '의료': 'linear-gradient(135deg, #fc5c65 0%, #fd79a8 100%)', // Pink-Red
      '기타': 'linear-gradient(135deg, #778ca3 0%, #2d3436 100%)'  // Gray
    };
    return colors[category] || colors['기타'];
  };

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const handleTimeSlotClick = (day, hour) => {
    if (onTimeSlotClick) {
      onTimeSlotClick(day, hour);
    }
  };

  const getEventsForDayAndHour = (day, hour) => {
    return allEvents.filter(event => {
      const eventDate = new Date(event.scheduleDate || event.date);
      const eventStartTime = event.startTime || '00:00:00';
      const eventHour = parseInt(eventStartTime.split(':')[0]);
      
      return eventDate.getDate() === day.getDate() &&
             eventDate.getMonth() === day.getMonth() &&
             eventDate.getFullYear() === day.getFullYear() &&
             eventHour === hour;
    });
  };

  return (
    <div className="sch-calendar-week-view">
      <div className="sch-calendar-week-view__header">
        <div className="sch-calendar-week-view__time-header">시간</div>
        {weekDays.map((day, index) => {
          const isToday = day.toDateString() === new Date().toDateString();
          const isSunday = index === 0;
          const isSaturday = index === 6;
          
          let dayHeaderClass = 'sch-calendar-week-view__day-header';
          if (isToday) dayHeaderClass += ' sch-calendar-week-view__day-header--today';
          if (isSunday) dayHeaderClass += ' sch-calendar-week-view__day-header--sunday';
          if (isSaturday) dayHeaderClass += ' sch-calendar-week-view__day-header--saturday';
          
          return (
            <div 
              key={index} 
              className={dayHeaderClass}
            > 
              <span className="sch-calendar-week-view__day-name">
                {day.toLocaleDateString('ko-KR', { weekday: 'short' })}
              </span>
              <span className="sch-calendar-week-view__day-date">
                {day.getDate()}
              </span>
            </div>
          );
        })}
      </div>
      
      <div className="sch-calendar-week-view__content">
        {hours.map(hour => (
          <div key={hour} className="sch-calendar-week-view__time-slot-row">
            <div className="sch-calendar-week-view__time-slot">
              {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
            </div>
            {weekDays.map((day, dayIndex) => (
              <div 
                key={dayIndex}
                className="sch-calendar-week-view__day-slot"
                onClick={() => handleTimeSlotClick(day, hour)}
                title={`${day.getDate()}일 ${hour}시에 일정 추가`}
              >
                {getEventsForDayAndHour(day, hour).map(event => (
                  <div 
                    key={event.scheduleId} 
                    className="sch-calendar-week-view__event"
                    style={{ background: getCategoryColor(event.category) }}
                  >
                    {event.title}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

SchCalendarWeekView.propTypes = {
  date: PropTypes.instanceOf(Date).isRequired,
  events: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      time: PropTypes.string,
      date: PropTypes.instanceOf(Date).isRequired,
    })
  ),
  onTimeSlotClick: PropTypes.func,
};



export default SchCalendarWeekView;