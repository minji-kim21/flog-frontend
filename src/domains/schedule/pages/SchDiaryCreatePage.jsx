import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import TopNavigation from "../../../commons/components/TopNavigation";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import { schDiaryService } from "../services/schDiaryService";
import '../css/SchDiaryCreatePage.css';

const SchDiaryCreatePage = ({ initialData }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const userId = 1;
  const urlDate = searchParams.get('date');
  
  const [title, setTitle] = useState(initialData?.title || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [date, setDate] = useState(initialData?.date || urlDate || new Date().toISOString().split('T')[0]);
  const [mood, setMood] = useState(initialData?.mood || '😊');
  const [weather, setWeather] = useState(initialData?.weather || '☀️');
  const [saving, setSaving] = useState(false);

  const moodMapping = {
    '😍': 'VERY_HAPPY',
    '😊': 'HAPPY', 
    '🤗': 'OPENHANDS',
    '🤔': 'NEUTRAL',
    '😴': 'SLEEPY',
    '😢': 'SAD',
    '😰': 'STUNNED',
    '😡': 'ANGRY'
  };

  const weatherMapping = {
    '☀️': 'SUNNY',
    '🌈': 'RAINBOW',
    '⛅': 'LILCLOUDY',
    '☁️': 'CLOUDY',
    '🌙': 'MOONY',
    '🌧️': 'RAINY',
    '⛈️': 'STORMY',
    '❄️': 'SNOWY'
  };

  const moodOptions = ['😍', '😊', '🤗', '🤔', '😴', '😢', '😰', '😡'];
  const weatherOptions = ['☀️', '🌈', '⛅', '☁️', '🌙', '🌧️', '⛈️', '❄️'];

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('일기 제목을 입력해주세요.');
      return;
    }

    if (!content.trim()) {
      alert('일기 내용을 입력해주세요.');
      return;
    }

    try {
      setSaving(true);
      
      const diaryData = {
        title: title.trim(),
        content: content.trim(),
        diaryDate: date, 
        mood: moodMapping[mood], // Convert emoji to enum
        weather: weatherMapping[weather] // Convert emoji to enum
      };

      const response = await schDiaryService.createDiary(diaryData);

      // alert('일기가 성공적으로 저장되었습니다.');
      //   navigate('/schedule/diaries');
      
      if (response.success === true) {
        alert('일기가 성공적으로 저장되었습니다.');
        navigate('/schedule/view-diary');
      } else {
        alert('일기 저장에 실패했습니다. 다시 시도해주세요.');
      }
    } catch (error) {
      console.error('Error creating diary:', error);
      alert('일기 저장 중 오류가 발생했습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/schedule');
  };

  return (
    <div className="container">
      <TopNavigation />
      <div className="sch-diary-create-page__content">
        <h1 className="sch-diary-create-page__title">새 일기 작성</h1>
        
        <div className="sch-diary-create-page__form-container">
          <form className="sch-diary-create-page__form" onSubmit={handleSubmit}>
            <div className="sch-diary-create-page__form-group">
              <label className="sch-diary-create-page__label">날짜 *</label>
              <input
                type="date"
                className="sch-diary-create-page__input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="sch-diary-create-page__mood-weather">
              <div className="sch-diary-create-page__form-group">
                <label className="sch-diary-create-page__label">기분</label>
                <div className="sch-diary-create-page__emoji-selector">
                  {moodOptions.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      className={`sch-diary-create-page__emoji-option ${mood === emoji ? 'active' : ''}`}
                      onClick={() => setMood(emoji)}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sch-diary-create-page__form-group">
                <label className="sch-diary-create-page__label">날씨</label>
                <div className="sch-diary-create-page__emoji-selector">
                  {weatherOptions.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      className={`sch-diary-create-page__emoji-option ${weather === emoji ? 'active' : ''}`}
                      onClick={() => setWeather(emoji)}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="sch-diary-create-page__form-group">
              <label className="sch-diary-create-page__label">제목 *</label>
              <input
                type="text"
                className="sch-diary-create-page__input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="오늘의 일기 제목을 입력하세요"
                required
              />
            </div>

            <div className="sch-diary-create-page__form-group">
              <label className="sch-diary-create-page__label">내용 *</label>
              <textarea
                className="sch-diary-create-page__textarea"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="오늘 하루는 어땠나요? 자유롭게 작성해보세요."
                rows="10"
                required
              />
            </div>

            <div className="sch-diary-create-page__buttons">
              <button
                type="button"
                className="sch-diary-create-page__button sch-diary-create-page__button--cancel"
                onClick={handleCancel}
                disabled={saving}
              >
                취소
              </button>
              <button
                type="submit"
                className="sch-diary-create-page__button sch-diary-create-page__button--save"
                disabled={saving || !title.trim() || !content.trim()}
              >
                {saving ? '저장 중...' : '일기 저장'}
              </button>
            </div>
          </form>
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
};

SchDiaryCreatePage.propTypes = {
  initialData: PropTypes.shape({
    title: PropTypes.string,
    content: PropTypes.string,
    date: PropTypes.string,
    mood: PropTypes.string,
    weather: PropTypes.string,
  }),
};



export default SchDiaryCreatePage;
