import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/SchViewSchedulePage.css';
import BottomNavigation from '../../../commons/components/BottomNavigation';

const SchViewSchedulePage = () => {
  const navigate = useNavigate();

  const schedules = [
    {
      id: 1,
      title: '팀 미팅',
      time: '09:00',
      date: '2025-08-11',
      description: '주간 팀 스탠드업 미팅으로 프로젝트 진행 상황을 논의',
      category: '업무'
    },
    {
      id: 2,
      title: '병원 진료',
      time: '14:30',
      date: '2025-08-11',
      description: '김영수 선생님과 연간 건강 검진 예약',
      category: '건강'
    },
    {
      id: 3,
      title: '사라와 점심',
      time: '12:00',
      date: '2025-08-12',
      description: '새로 오픈한 이탈리안 레스토랑에서 친구와 점심식사',
      category: '개인'
    },
    {
      id: 4,
      title: '프로젝트 마감',
      time: '17:00',
      date: '2025-08-13',
      description: '클라이언트에게 최종 프로젝트 결과물 제출',
      category: '업무'
    },
    {
      id: 5,
      title: '헬스장 운동',
      time: '18:00',
      date: '2025-08-14',
      description: '개인 트레이너와 함께 하체 운동 세션',
      category: '운동'
    }
  ];

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleAddScheduleClick = () => {
    navigate('/schedule/create');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
  };  

  return (
    <div className="sch-view-schedule-page">
      <div className="sch-view-schedule-header">
        <button 
          className="sch-view-schedule-back-btn" 
          onClick={handleBackClick}
        >
          <i className="fas fa-arrow-left"></i>
        </button>
        <h1 className="sch-view-schedule-title">모든 일정</h1>
      </div>

      <div className="sch-view-schedule-content">
        <div className="sch-view-schedule-list">
          {schedules.map((schedule) => (
            <div key={schedule.id} className="sch-view-schedule-item">
              <div className="sch-view-schedule-time">
                <div className="sch-view-schedule-time-text">{schedule.time}</div>
                <div className="sch-view-schedule-date-text">{formatDate(schedule.date)}</div>
              </div>
              
              <div className="sch-view-schedule-details">
                <div className="sch-view-schedule-title-text">{schedule.title}</div>
                <div className="sch-view-schedule-description">{schedule.description}</div>
                <div className="sch-view-schedule-category">{schedule.category}</div>
              </div>

              <div className="sch-view-schedule-actions">
                <button className="sch-view-schedule-edit-btn">
                  수정
                </button>
                <button className="sch-view-schedule-delete-btn">
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sch-view-schedule-footer" style={{minWidth: '375px', maxWidth: '425px', margin: '0 auto'}}>
        <button 
          className="sch-view-schedule-add-btn"
          onClick={handleAddScheduleClick}
        >
          일정 추가
        </button>
        <button className="sch-view-schedule-list-btn">
          일정 목록
        </button>
      </div>
      <BottomNavigation />
    </div>
  );
};

export default SchViewSchedulePage;
