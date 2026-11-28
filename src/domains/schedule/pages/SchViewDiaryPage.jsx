import React, { useState, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/SchViewDiaryPage.css';
import BottomNavigation from '../../../commons/components/BottomNavigation';
import { diaryService } from '../services/scheduleApiService';


const SchViewDiaryPage = () => {
  const navigate = useNavigate();

  // 1. 일기 데이터를 저장할 상태를 만듭니다.
  const [diaries, setDiaries] = useState([]);

  // 2. 컴포넌트가 로드될 때 데이터를 가져옵니다.
  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        // diaryService의 getDiaries 함수를 호  출합니다.
        const response = await diaryService.getDiaries();
        
        // 응답에서 데이터 배열을 추출하여 상태에 저장합니다.
        setDiaries(response.data.data);

      } catch (error) {
        // 오류가 발생하면 콘솔에 로그를 남깁니다.
        console.error('Failed to fetch diaries:', error);
      }
    };

    fetchDiaries();
  }, []);

  const handleBackClick = () => {
    navigate(-1);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
  };

  const getMoodEmoji = (mood) => {
    const moodEmojis = {
      'VERY_HAPPY': '😍',
      'HAPPY': '😊',
      'OPENHANDS': '🤗',
      'NEUTRAL': '🤔',
      'SLEEPY': '😴',
      'SAD': '😢',
      'STUNNED': '😰',
      'ANGRY': '😡'
    };
    return moodEmojis[mood] || '😊';
  };

  const getWeatherIcon = (weather) => {
    const weatherEmojis = {
      'SUNNY': '☀️',
      'RAINBOW': '🌈',
      'LILCLOUDY': '⛅',
      'CLOUDY': '☁️',
      'MOONY': '🌙',
      'RAINY': '🌧️',
      'STORMY': '⛈️',
      'SNOWY': '❄️'
    };
    return weatherEmojis[weather] || '☀️';
  };

  return (
    <div className="sch-view-diary-page">
      <div className="sch-view-diary-header">
        <button 
          className="sch-view-diary-back-btn" 
          onClick={handleBackClick}
        >
          <i className="fas fa-arrow-left"></i>
        </button>
        <h1 className="sch-view-diary-title">내 일기 목록</h1>
      </div>

      <div className="sch-view-diary-content">
        <div className="sch-view-diary-list">
          {diaries.map((diary) => (
            <div key={diary.id} className="sch-view-diary-item">
              <div className="sch-view-diary-header-info">
                <div className="sch-view-diary-date">
                  <i className="fas fa-calendar"></i>
                  {formatDate(diary.diaryDate)}
                </div>
                <div className="sch-view-diary-meta">
                  <span className="sch-view-diary-mood">
                    {getMoodEmoji(diary.mood)}
                  </span>
                  <span className="sch-view-diary-weather">
                    {getWeatherIcon(diary.weather)}
                  </span>
                </div>
              </div>
              
              <div className="sch-view-diary-main">
                <h3 className="sch-view-diary-entry-title">{diary.title}</h3>
                <p className="sch-view-diary-content-text">{diary.content}</p>
              </div>

              <div className="sch-view-diary-actions">
                <button className="sch-view-diary-edit-btn">
                  <i className="fas fa-edit"></i>
                  수정
                </button>
                <button className="sch-view-diary-delete-btn">
                  <i className="fas fa-trash"></i>
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
        <BottomNavigation />
    </div>
  );
};

export default SchViewDiaryPage;
