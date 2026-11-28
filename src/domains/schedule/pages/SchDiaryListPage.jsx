import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNavigation from "../../../commons/components/TopNavigation";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import { schDiaryService } from "../services/schDiaryService";
import '../css/SchDiaryListPage.css';

const SchDiaryListPage = () => {
  const navigate = useNavigate();
  const userId = 1;
  
  const [diaries, setDiaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().substring(0, 7));
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadDiaries();
  }, [selectedMonth]);

  const loadDiaries = async () => {
    try {
      setLoading(true);
      const response = await schDiaryService.getDiaries(userId, { month: selectedMonth });
      
      if (response.result === 'success' && response.data) {
        setDiaries(response.data);
      } else {
        setDiaries([]);
      }
    } catch (error) {
      console.error('Error loading diaries:', error);
      setDiaries([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDiary = async (diaryId) => {
    if (!window.confirm('정말로 이 일기를 삭제하시겠습니까?')) {
      return;
    }

    try {
      const response = await schDiaryService.deleteDiary(userId, diaryId);
      
      if (response.result === 'success') {
        setDiaries(diaries.filter(diary => diary.id !== diaryId));
        alert('일기가 성공적으로 삭제되었습니다.');
      } else {
        alert('일기 삭제에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error deleting diary:', error);
      alert('일기 삭제 중 오류가 발생했습니다.');
    }
  };

  const handleEditDiary = (diary) => {
    navigate(`/schedule/diary/edit/${diary.id}`, { state: { diary } });
  };

  const filteredDiaries = diaries.filter(diary =>
    diary.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    diary.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'short'
    });
  };

  const getMonthOptions = () => {
    const options = [];
    const currentDate = new Date();
    
    for (let i = -6; i <= 6; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() + i, 1);
      const monthString = date.toISOString().substring(0, 7);
      const displayString = date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long' });
      
      options.push({ value: monthString, label: displayString });
    }
    
    return options;
  };

  return (
    <div className="container">
      <TopNavigation />
      <div className="sch-diary-list-page__content">
        <div className="sch-diary-list-page__header">
          <h1 className="sch-diary-list-page__title">내 일기</h1>
          <button
            className="sch-diary-list-page__add-button"
            onClick={() => navigate('/schedule/diary/create')}
          >
            + 새 일기
          </button>
        </div>

        <div className="sch-diary-list-page__filters">
          <div className="sch-diary-list-page__filter-group">
            <label className="sch-diary-list-page__filter-label">월별 조회</label>
            <select
              className="sch-diary-list-page__month-select"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              {getMonthOptions().map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sch-diary-list-page__filter-group">
            <label className="sch-diary-list-page__filter-label">검색</label>
            <input
              type="text"
              className="sch-diary-list-page__search-input"
              placeholder="제목이나 내용으로 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="sch-diary-list-page__list-container">
          {loading ? (
            <div className="sch-diary-list-page__loading">
              <div className="sch-diary-list-page__loading-spinner"></div>
              <p>일기를 불러오는 중...</p>
            </div>
          ) : filteredDiaries.length === 0 ? (
            <div className="sch-diary-list-page__empty">
              <div className="sch-diary-list-page__empty-icon">📔</div>
              <h3>작성된 일기가 없습니다</h3>
              <p>
                {searchTerm ? '검색 조건에 맞는 일기가 없습니다.' : '첫 번째 일기를 작성해보세요!'}
              </p>
              <button
                className="sch-diary-list-page__empty-button"
                onClick={() => navigate('/schedule/diary/create')}
              >
                일기 작성하기
              </button>
            </div>
          ) : (
            <div className="sch-diary-list-page__list">
              {filteredDiaries.map((diary) => (
                <div key={diary.id} className="sch-diary-list-page__item">
                  <div className="sch-diary-list-page__item-header">
                    <div className="sch-diary-list-page__item-date">
                      {formatDate(diary.date)}
                    </div>
                    <div className="sch-diary-list-page__item-meta">
                      <span className="sch-diary-list-page__item-mood">{diary.mood}</span>
                      <span className="sch-diary-list-page__item-weather">{diary.weather}</span>
                    </div>
                  </div>
                  
                  <h3 className="sch-diary-list-page__item-title">{diary.title}</h3>
                  
                  <p className="sch-diary-list-page__item-content">
                    {diary.content.length > 150 
                      ? diary.content.substring(0, 150) + '...' 
                      : diary.content
                    }
                  </p>
                  
                  <div className="sch-diary-list-page__item-actions">
                    <button
                      className="sch-diary-list-page__action-button sch-diary-list-page__action-button--edit"
                      onClick={() => handleEditDiary(diary)}
                    >
                      수정
                    </button>
                    <button
                      className="sch-diary-list-page__action-button sch-diary-list-page__action-button--delete"
                      onClick={() => handleDeleteDiary(diary.id)}
                    >
                      삭제
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
};

export default SchDiaryListPage;
