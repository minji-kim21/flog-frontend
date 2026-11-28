import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import MultiOptionFab from '../MultiOptionFab';
import ViewNavigationFab from '../ViewNavigationFab';
import '../../css/SchCalendarMonthView.css';

const SchCalendarMonthView = ({ currentDate, events = [], onDayClick = () => {} }) => {
  const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  const sampleEvents = [
    {
      scheduleId: 1,
      title: '수학 학원 보충수업',
      scheduleDate: new Date(2025, 7, 8),
      startTime: '09:00:00',
      category: '학습',
      type: 'schedule'
    },
    {
      scheduleId: 2,
      title: '민지와 카페 약속',
      scheduleDate: new Date(2025, 7, 8),
      startTime: '14:00:00',
      category: '약속',
      type: 'schedule'
    },
    {
      scheduleId: 3,
      title: '오늘의 일기 작성',
      scheduleDate: new Date(2025, 7, 10),
      startTime: '18:00:00',
      category: '일상',
      type: 'diary'
    },
    {
      scheduleId: 4,
      title: '영어 과외 수업',
      scheduleDate: new Date(2025, 7, 15),
      startTime: '10:00:00',
      category: '학습',
      type: 'schedule'
    },
    {
      scheduleId: 5,
      title: '프로젝트 완료하기',
      scheduleDate: new Date(2025, 7, 20),
      startTime: '19:00:00',
      category: '업무',
      type: 'todo'
    },
    {
      scheduleId: 6,
      title: '치과 정기 검진',
      scheduleDate: new Date(2025, 8, 5),
      startTime: '11:00:00',
      category: '의료',
      type: 'schedule'
    },
    {
      scheduleId: 7,
      title: '점심 시간 생각 정리',
      scheduleDate: new Date(2025, 8, 12),
      startTime: '12:00:00',
      category: '식사',
      type: 'diary'
    },
    {
      scheduleId: 8,
      title: '피아노 개인 레슨',
      scheduleDate: new Date(2025, 8, 18),
      startTime: '16:00:00',
      category: '학습',
      type: 'schedule'
    },
    {
      scheduleId: 9,
      title: '장보기 리스트 작성',
      scheduleDate: new Date(2025, 8, 25),
      startTime: '20:00:00',
      category: '쇼핑',
      type: 'todo'
    },
    {
      scheduleId: 10,
      title: '가족 모임 참석',
      scheduleDate: new Date(2025, 9, 3),
      startTime: '17:00:00',
      category: '약속',
      type: 'schedule'
    },
    {
      scheduleId: 11,
      title: '독서 후기 작성',
      scheduleDate: new Date(2025, 9, 15),
      startTime: '14:00:00',
      category: '학습',
      type: 'diary'
    },
    {
      scheduleId: 12,
      title: '운동 계획 세우기',
      scheduleDate: new Date(2025, 9, 22),
      startTime: '08:00:00',
      category: '운동',
      type: 'todo'
    }
  ];

  const allEvents = events.length > 0 ? events : sampleEvents;

  const getCategoryColor = (category, type) => {
    if (type === 'schedule') {
      const colors = {
        '학습': 'linear-gradient(135deg, #7ed321 0%, #8bc34a 100%)',
        '약속': 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
        '일상': 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)',
        '식사': 'linear-gradient(135deg, #feca57 0%, #ff9ff3 100%)', // Yellow-Pink
        '운동': 'linear-gradient(135deg, #3742fa 0%, #2f3542 100%)', // Blue-Dark
        '업무': 'linear-gradient(135deg, #a55eea 0%, #26de81 100%)', // Purple-Green
        '의료': 'linear-gradient(135deg, #fc5c65 0%, #fd79a8 100%)', // Pink-Red
        '기타': 'linear-gradient(135deg, #778ca3 0%, #2d3436 100%)'  // Gray
      };
      return colors[category] || colors['기타'];
    } else if (type === 'diary') {
      return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'; // Purple for diary
    } else if (type === 'todo') {
      return 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'; // Pink for todo
    }
    return 'linear-gradient(135deg, #778ca3 0%, #2d3436 100%)'; // Default gray
  };

  const handleEventClick = (event, e) => {
    e.stopPropagation(); // Prevent day click
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  const handleEditEvent = () => {
    if (selectedEvent.type === 'schedule') {
      // Pass the event data as URL parameters for pre-filling
      const params = new URLSearchParams({
        edit: selectedEvent.scheduleId,
        title: selectedEvent.title,
        category: selectedEvent.category,
        date: selectedEvent.scheduleDate.toISOString().split('T')[0],
        time: selectedEvent.startTime
      });
      navigate(`/schedule/create?${params.toString()}`);
    } else if (selectedEvent.type === 'diary') {
      navigate(`/schedule/diary/edit/${selectedEvent.scheduleId}`);
    } else if (selectedEvent.type === 'todo') {
      navigate(`/schedule/todo/edit/${selectedEvent.scheduleId}`);
    }
    setShowEventModal(false);
  };

  const handleDeleteEvent = () => {
    // In a real app, this would call an API to delete the event
    console.log('Delete event:', selectedEvent);
    setShowEventModal(false);
    // You could also add a callback prop to handle the actual deletion
  };

  const closeModal = () => {
    setShowEventModal(false);
    setSelectedEvent(null);
  };

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfWeek = getFirstDayOfMonth(year, month);

  const days = [];

  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <>
      <div className="sch-calendar-month-container">
        {/* Calendar */}
        <div className="sch-calendar-month-view">
        <div className="sch-calendar-month-view__weekdays">
          {dayNames.map((name, index) => {
            let weekdayClass = "sch-calendar-month-view__weekday-name";
            if (index === 0) weekdayClass += " sch-calendar-month-view__weekday-name--sunday";
            if (index === 6) weekdayClass += " sch-calendar-month-view__weekday-name--saturday";
            
            return (
              <div key={name} className={weekdayClass}>
                {name}
              </div>
            );
          })}
        </div>
        <div className="sch-calendar-month-view__days-grid">
          {days.map((day, index) => {
            const isToday = isCurrentMonth && day === today.getDate();
            const dayOfWeek = index % 7; // 0=Sunday, 6=Saturday
            const isSunday = dayOfWeek === 0;
            const isSaturday = dayOfWeek === 6;
            
            const dayEvents = day ? allEvents.filter(event => {
              const eventDate = new Date(event.scheduleDate || event.date);
              return eventDate.getDate() === day && 
                     eventDate.getMonth() === month && 
                     eventDate.getFullYear() === year;
            }) : [];

            let dayCellClass = "sch-calendar-month-view__day-cell";
            if (!day) dayCellClass += " sch-calendar-month-view__day-cell--empty";
            if (isToday) dayCellClass += " sch-calendar-month-view__day-cell--today";
            if (isSunday) dayCellClass += " sch-calendar-month-view__day-cell--sunday";
            if (isSaturday) dayCellClass += " sch-calendar-month-view__day-cell--saturday";

            return (
              <div
                key={index}
                className={dayCellClass}
                onClick={() => day && onDayClick(new Date(year, month, day))}
              >
                {day && (
                  <>
                    <span className="sch-calendar-month-view__day-number">{day}</span>
                    <div className="sch-calendar-month-view__events">
                      {dayEvents.slice(0, 3).map((event, idx) => (
                        <div 
                          key={event.scheduleId || idx} 
                          className="sch-calendar-month-view__event"
                          style={{ background: getCategoryColor(event.category, event.type) }}
                          onClick={(e) => handleEventClick(event, e)}
                          title={`${event.title} (${event.type})`}
                        >
                          {event.title || event.name}
                        </div>
                      ))}
                      {dayEvents.length > 3 && (
                        <div 
                          className="sch-calendar-month-view__event-more"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Navigate to a general view page or show modal
                            navigate('/schedule/view-schedules');
                          }}
                        >
                          +{dayEvents.length - 3} more
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
        </div>
        
        {/* Action Buttons */}
        <div className="fab-button-container">
          <MultiOptionFab />
          <ViewNavigationFab />
        </div>
      </div>

      {/* Event Modal */}
      {showEventModal && selectedEvent && (
        <div className="sch-event-modal-overlay" onClick={closeModal}>
          <div className="sch-event-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sch-event-modal-header">
              <h3 className="sch-event-modal-title">{selectedEvent.title}</h3>
              <button className="sch-event-modal-close" onClick={closeModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="sch-event-modal-content">
              <div className="sch-event-modal-info">
                <div className="sch-event-modal-detail">
                  <i className="fas fa-calendar"></i>
                  <span>{new Date(selectedEvent.scheduleDate).toLocaleDateString('ko-KR')}</span>
                </div>
                <div className="sch-event-modal-detail">
                  <i className="fas fa-clock"></i>
                  <span>{selectedEvent.startTime}</span>
                </div>
                <div className="sch-event-modal-detail">
                  <i className="fas fa-tag"></i>
                  <span>{selectedEvent.category}</span>
                </div>
                <div className="sch-event-modal-detail">
                  <i className="fas fa-bookmark"></i>
                  <span>{selectedEvent.type}</span>
                </div>
              </div>
            </div>
            
            <div className="sch-event-modal-actions">
              <button className="sch-event-modal-edit-btn" onClick={handleEditEvent}>
                <i className="fas fa-edit"></i>
                수정
              </button>
              <button className="sch-event-modal-delete-btn" onClick={handleDeleteEvent}>
                <i className="fas fa-trash"></i>
                삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

SchCalendarMonthView.propTypes = {
  currentDate: PropTypes.instanceOf(Date).isRequired,
  events: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      time: PropTypes.string,
      date: PropTypes.instanceOf(Date).isRequired,
    })
  ),
  onDayClick: PropTypes.func,
};

export default SchCalendarMonthView;