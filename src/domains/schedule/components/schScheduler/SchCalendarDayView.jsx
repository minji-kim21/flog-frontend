import React from 'react';
import PropTypes from 'prop-types';
import '../../css/SchCalendarDayView.css';

const SchCalendarDayView = ({ date, events, onTimeSlotClick }) => {
  const formattedDate = date.toLocaleDateString('ko-KR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Add sample events for demonstration - only August, September, October 2025
  const sampleEvents = [
    // August 8, 2025 events (today)
    {
      scheduleId: 1,
      title: '수학학원 보충',
      startTime: '09:00:00',
      location: '강남 학원가',
      category: '학습'
    },
    {
      scheduleId: 2,
      title: '민지 만나기',
      startTime: '14:00:00',
      location: '홍대 카페',
      category: '약속'
    },
    {
      scheduleId: 3,
      title: '똥이 산책시키기',
      startTime: '18:00:00',
      location: '한강공원',
      category: '일상'
    },
    {
      scheduleId: 4,
      title: '영어 과외',
      startTime: '10:00:00',
      category: '학습'
    },
    {
      scheduleId: 5,
      title: '점심약속',
      startTime: '12:00:00',
      location: '이태원 맛집',
      category: '식사'
    },
    {
      scheduleId: 6,
      title: '헬스장',
      startTime: '19:00:00',
      location: '동네 피트니스',
      category: '운동'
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

  const handleTimeSlotClick = (hour) => {
    if (onTimeSlotClick) {
      onTimeSlotClick(date, hour);
    }
  };

  const getEventsForHour = (hour) => {
    return allEvents.filter(event => {
      const eventStartTime = event.startTime || '00:00:00';
      const eventHour = parseInt(eventStartTime.split(':')[0]);
      return eventHour === hour;
    });
  };

  return (
    <div className="sch-calendar-day-view">
      <div className="sch-calendar-day-view__header">
        <h2 className="sch-calendar-day-view__date">{formattedDate}</h2>
      </div>
      
      <div className="sch-calendar-day-view__content">
        <div className="sch-calendar-day-view__time-slots">
          {hours.map(hour => (
            <div key={hour} className="sch-calendar-day-view__time-slot">
              <div className="sch-calendar-day-view__time-label">
                {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
              </div>
              <div 
                className="sch-calendar-day-view__time-content"
                onClick={() => handleTimeSlotClick(hour)}
                title={`${hour}시에 일정 추가`}
              >
                {getEventsForHour(hour).map(event => (
                  <div 
                    key={event.scheduleId} 
                    className="sch-calendar-day-view__event"
                    style={{ background: getCategoryColor(event.category) }}
                  >
                    <div className="sch-calendar-day-view__event-title">
                      {event.title}
                    </div>
                    {event.location && (
                      <div className="sch-calendar-day-view__event-location">
                        📍 {event.location}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {allEvents.length === 0 && (
          <div className="sch-calendar-day-view__no-events">
            일정이 없습니다. 시간대를 클릭하여 일정을 추가하세요.
          </div>
        )}
      </div>
    </div>
  );
};

SchCalendarDayView.propTypes = {
  date: PropTypes.instanceOf(Date).isRequired,
  events: PropTypes.arrayOf(
    PropTypes.shape({
      scheduleId: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      startTime: PropTypes.string,
      location: PropTypes.string,
    })
  ),
  onTimeSlotClick: PropTypes.func,
};

SchCalendarDayView.setDefault
 = {
  events: [],
  onTimeSlotClick: null,
};

export default SchCalendarDayView;
