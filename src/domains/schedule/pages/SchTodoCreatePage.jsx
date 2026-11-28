import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import TopNavigation from "../../../commons/components/TopNavigation";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import { schTodoService } from "../services/schTodoService";
import '../css/SchTodoCreatePage.css';

const SchTodoCreatePage = ({ initialData }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const userId = 1;
  const urlDate = searchParams.get('date');
  
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [dueDate, setDueDate] = useState(initialData?.dueDate || urlDate || new Date().toISOString().split('T')[0]);
  const [priority, setPriority] = useState(initialData?.priority || 'medium');
  const [category, setCategory] = useState(initialData?.category || '일반');
  const [saving, setSaving] = useState(false);

  const priorityOptions = [
    { value: 'low', label: '낮음', color: '#4caf50', emoji: '🟢' },
    { value: 'medium', label: '보통', color: '#ff9800', emoji: '🟡' },
    { value: 'high', label: '높음', color: '#f44336', emoji: '🔴' }
  ];

  const categoryOptions = [
    '일반', '업무', '학습', '운동', '쇼핑', '건강', '취미', '약속', '기타'
  ];




  const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!title.trim()) {
    alert('할일 제목을 입력해주세요.');
    return;
  }

  try {
    setSaving(true);
    
    const todoData = {
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority: priority, 
      category: category, 
      isCompleted: false
    };

    await schTodoService.createTodo(todoData);
    // 이 코드가 실행되었다면 API 호출이 성공한 것입니다.
    alert('할일이 성공적으로 추가되었습니다.');
    navigate('/schedule/view-todo');

  } catch (error) {
    console.error('Error creating todo:', error);
    alert('할일 추가 중 오류가 발생했습니다.');
  } finally {
    setSaving(false);
  }
};

  const handleCancel = () => {
    navigate('/schedule');
  };

  const getPriorityOption = (value) => {
    return priorityOptions.find(option => option.value === value);
  };

  return (
    <div className="container">
      <TopNavigation />
      <div className="sch-todo-create-page__content">
        <h1 className="sch-todo-create-page__title">새 할일 추가</h1>
        
        <div className="sch-todo-create-page__form-container">
          <form className="sch-todo-create-page__form" onSubmit={handleSubmit}>
            <div className="sch-todo-create-page__form-group">
              <label className="sch-todo-create-page__label">할일 제목 *</label>
              <input
                type="text"
                className="sch-todo-create-page__input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="오늘 해야 할 일을 입력하세요"
                required
              />
            </div>

            <div className="sch-todo-create-page__form-group">
              <label className="sch-todo-create-page__label">마감일 *</label>
              <input
                type="date"
                className="sch-todo-create-page__input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </div>

            <div className="sch-todo-create-page__priority-category">
              <div className="sch-todo-create-page__form-group">
                <label className="sch-todo-create-page__label">우선순위</label>
                <div className="sch-todo-create-page__priority-selector">
                  {priorityOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`sch-todo-create-page__priority-option ${priority === option.value ? 'active' : ''}`}
                      onClick={() => setPriority(option.value)}
                      style={{ '--priority-color': option.color }}
                    >
                      <span className="sch-todo-create-page__priority-emoji">{option.emoji}</span>
                      <span className="sch-todo-create-page__priority-label">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="sch-todo-create-page__form-group">
                <label className="sch-todo-create-page__label">카테고리</label>
                <select
                  className="sch-todo-create-page__select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categoryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sch-todo-create-page__form-group">
              <label className="sch-todo-create-page__label">상세 설명</label>
              <textarea
                className="sch-todo-create-page__textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="할일에 대한 자세한 설명을 입력하세요 (선택사항)"
                rows="6"
              />
            </div>

            <div className="sch-todo-create-page__preview">
              <h3 className="sch-todo-create-page__preview-title">미리보기</h3>
              <div className="sch-todo-create-page__preview-item">
                <div className="sch-todo-create-page__preview-header">
                  <span className="sch-todo-create-page__preview-priority">
                    {getPriorityOption(priority).emoji}
                  </span>
                  <span className="sch-todo-create-page__preview-category">{category}</span>
                </div>
                <div className="sch-todo-create-page__preview-content">
                  <h4>{title || '할일 제목을 입력하세요'}</h4>
                  {description && <p>{description}</p>}
                  <div className="sch-todo-create-page__preview-date">
                    📅 {new Date(dueDate).toLocaleDateString('ko-KR')}
                  </div>
                </div>
              </div>
            </div>

            <div className="sch-todo-create-page__buttons">
              <button
                type="button"
                className="sch-todo-create-page__button sch-todo-create-page__button--cancel"
                onClick={handleCancel}
                disabled={saving}
              >
                취소
              </button>
              <button
                type="submit"
                className="sch-todo-create-page__button sch-todo-create-page__button--save"
                disabled={saving || !title.trim()}
              >
                {saving ? '저장 중...' : '할일 추가'}
              </button>
            </div>
          </form>
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
};

SchTodoCreatePage.propTypes = {
  initialData: PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string,
    dueDate: PropTypes.string,
    priority: PropTypes.string,
    category: PropTypes.string,
  }),
};


export default SchTodoCreatePage;
