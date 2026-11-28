import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import TopNavigation from "../../../commons/components/TopNavigation";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import { schScheduleService } from "../services/schScheduleService";
import { schCategoryService } from "../services/schCategoryService";
import '../css/SchScheduleCreatePage.css';

const SchScheduleCreatePage = ({ initialData = {} }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const urlDate = searchParams.get('date');
  const urlTime = searchParams.get('time');
  const editId = searchParams.get('edit');
  const editTitle = searchParams.get('title');
  const editCategory = searchParams.get('category');
  const editDate = searchParams.get('date');
  const editTime = searchParams.get('time');
  
  const [title, setTitle] = useState(initialData?.title || editTitle || '');
  const [startDate, setStartDate] = useState(initialData?.startDate || editDate || urlDate || '');
  const [startTime, setStartTime] = useState(initialData?.startTime || editTime || urlTime || '');
  const [endDate, setEndDate] = useState(initialData?.endDate || editDate || urlDate || '');
  const [endTime, setEndTime] = useState(initialData?.endTime || '');
  const [location, setLocation] = useState(initialData?.location || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [allDay, setAllDay] = useState(initialData?.allDay || false);
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || '');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showNewCategoryForm, setShowNewCategoryForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (urlTime && !endTime) {
      const [hours, minutes] = urlTime.split(':');
      const endHour = (parseInt(hours) + 1) % 24;
      setEndTime(`${endHour.toString().padStart(2, '0')}:${minutes}`);
    }
  }, [urlTime, endTime]);

  useEffect(() => {
    if (editCategory && categories.length > 0) {
      const matchingCategory = categories.find(cat => cat.categoryName === editCategory);
      if (matchingCategory) {
        setCategoryId(matchingCategory.categoryId);
      }
    }
  }, [editCategory, categories]);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const cats = await schCategoryService.getCategories();
      if (Array.isArray(cats)) setCategories(cats);
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) return;
    
    try {
      const created = await schCategoryService.createCategory({
        categoryName: newCategoryName.trim()
      });

      // 목록 새로고침
      await loadCategories();

      // 1) 서버가 생성 객체를 리턴했다면 그걸로 선택
      if (created?.categoryId) {
        setCategoryId(created.categoryId);
      } else {
        // 2) 아니면 이름으로 매칭해서 선택
        const match = (categories || []).find(c => c.categoryName === newCategoryName.trim());
        if (match) setCategoryId(match.categoryId);
      }

      setShowNewCategoryForm(false);
      setNewCategoryName('');
    } catch (error) {
      console.error('Error creating category:', error);
      alert('카테고리 생성 중 오류가 발생했습니다.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('일정 제목을 입력해주세요.');
      return;
    }

    if (!startDate) {
      alert('시작 날짜를 선택해주세요.');
      return;
    }

    if (!endDate) {
      alert('종료 날짜를 선택해주세요.');
      return;
    }

    try {
      setSaving(true);
      
      const scheduleData = {
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        startDate,
        startTime: allDay ? '00:00:00' : `${startTime}:00`,
        endDate,
        endTime: allDay ? '23:59:59' : `${endTime}:00`,
        isAllDay: allDay,
        categoryId: categoryId || null,
        isRecurring: false,
        recurrencePattern: null,
        recurrenceEndDate: null
      };

      await schScheduleService.createSchedule(scheduleData);
      alert('일정이 성공적으로 저장되었습니다.');
      navigate('/schedule/view-schedule');
    } catch (error) {
      console.error('Error creating schedule:', error);
      alert('일정 저장 중 오류가 발생했습니다.');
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
      <div className="sch-schedule-create-page__content">
        <h1 className="sch-schedule-create-page__title">새 일정 추가</h1>
        
        <div className="sch-schedule-create-page__form-container">
          <form className="sch-schedule-create-page__form" onSubmit={handleSubmit}>
          <div className="sch-schedule-create-page__form-group">
            <label className="sch-schedule-create-page__label">일정 제목 *</label>
            <input
              type="text"
              className="sch-schedule-create-page__input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="일정 제목을 입력하세요"
              required
            />
          </div>

          <div className="sch-schedule-create-page__form-group">
            <label className="sch-schedule-create-page__label">카테고리</label>
            <div className="sch-schedule-create-page__category-container">
              <select
                className="sch-schedule-create-page__select"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              >
                <option value="">카테고리 선택</option>
                {categories.map((category) => (
                  <option key={category.categoryId} value={category.categoryId}>
                    {category.categoryName}
                  </option>
                ))}
              </select>
              <button 
                type="button" 
                className="sch-schedule-create-page__new-category-btn"
                onClick={() => setShowNewCategoryForm(true)}
              >
                + 새 카테고리
              </button>
            </div>
            {showNewCategoryForm && (
              <div className="sch-schedule-create-page__new-category-form">
                <input
                  type="text"
                  className="sch-schedule-create-page__input"
                  placeholder="새 카테고리 이름"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                />
                <div className="sch-schedule-create-page__new-category-actions">
                  <button 
                    type="button" 
                    className="sch-schedule-create-page__btn-small sch-schedule-create-page__btn-small--cancel"
                    onClick={() => {
                      setShowNewCategoryForm(false);
                      setNewCategoryName('');
                    }}
                  >
                    취소
                  </button>
                  <button 
                    type="button" 
                    className="sch-schedule-create-page__btn-small sch-schedule-create-page__btn-small--save"
                    onClick={handleCreateCategory}
                    disabled={!newCategoryName.trim()}
                  >
                    추가
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="sch-schedule-create-page__form-group sch-schedule-create-page__form-group--datetime">
            <div className="sch-schedule-create-page__datetime-input">
              <label className="sch-schedule-create-page__label">시작 날짜 *</label>
              <input
                type="date"
                className="sch-schedule-create-page__input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            {!allDay && (
              <div className="sch-schedule-create-page__datetime-input">
                <label className="sch-schedule-create-page__label">시작 시간</label>
                <input
                  type="time"
                  className="sch-schedule-create-page__input"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="sch-schedule-create-page__form-group sch-schedule-create-page__form-group--datetime">
            <div className="sch-schedule-create-page__datetime-input">
              <label className="sch-schedule-create-page__label">종료 날짜 *</label>
              <input
                type="date"
                className="sch-schedule-create-page__input"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
            {!allDay && (
              <div className="sch-schedule-create-page__datetime-input">
                <label className="sch-schedule-create-page__label">종료 시간</label>
                <input
                  type="time"
                  className="sch-schedule-create-page__input"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="sch-schedule-create-page__form-group sch-schedule-create-page__form-group--checkbox-small">
            <input
              type="checkbox"
              id="allDay"
              className="sch-schedule-create-page__checkbox-small"
              checked={allDay}
              onChange={(e) => setAllDay(e.target.checked)}
            />
            <label htmlFor="allDay" className="sch-schedule-create-page__checkbox-label-small">
              종일
            </label>
          </div>

          <div className="sch-schedule-create-page__form-group">
            <label className="sch-schedule-create-page__label">장소</label>
            <input
              type="text"
              className="sch-schedule-create-page__input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="장소를 입력하세요"
            />
          </div>

          <div className="sch-schedule-create-page__form-group">
            <label className="sch-schedule-create-page__label">설명</label>
            <textarea
              className="sch-schedule-create-page__textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="일정에 대한 설명을 입력하세요"
              rows="4"
            />
          </div>

          <div className="sch-schedule-create-page__buttons">
            <button
              type="button"
              className="sch-schedule-create-page__button sch-schedule-create-page__button--cancel"
              onClick={handleCancel}
              disabled={saving}
            >
              취소
            </button>
            <button
              type="submit"
              className="sch-schedule-create-page__button sch-schedule-create-page__button--save"
              disabled={saving || !title.trim()}
            >
              {saving ? '저장 중...' : '일정 저장'}
            </button>
          </div>
        </form>
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
};

SchScheduleCreatePage.propTypes = {
  initialData: PropTypes.shape({
    title: PropTypes.string,
    startDate: PropTypes.string,
    startTime: PropTypes.string,
    endDate: PropTypes.string,
    endTime: PropTypes.string,
    location: PropTypes.string,
    description: PropTypes.string,
    allDay: PropTypes.bool,
    categoryId: PropTypes.number,
  }),
};

export default SchScheduleCreatePage;