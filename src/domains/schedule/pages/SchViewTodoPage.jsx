import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/SchViewTodoPage.css';
import BottomNavigation from '../../../commons/components/BottomNavigation';
import { todoService } from '../services/scheduleApiService';
  const SchViewTodoPage = () => {
  const navigate = useNavigate();

  const [todos, setTodos] = useState([

  ]);
useEffect(() => {
    const fetchTodos = async () => {
      try {
        // diaryService의 getDiaries 함수를 호  출합니다.
        const response = await todoService.getTodos();
        
        // 응답에서 데이터 배열을 추출하여 상태에 저장합니다.
        setTodos(response.data.data);

      } catch (error) {
        // 오류가 발생하면 콘솔에 로그를 남깁니다.
        console.error('Failed to fetch todos:', error);
      }
    };

    fetchTodos();
  }, []);



  const handleBackClick = () => {
    navigate(-1);
  };

  const toggleTodoComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case '높음': return '#dc3545';
      case '보통': return '#ffc107';
      case '낮음': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return '기한 지남';
    if (diffDays === 0) return '오늘 마감';
    if (diffDays === 1) return '내일 마감';
    return `${diffDays}일 남음`;
  };

  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed && !b.completed) return 1;
    if (!a.completed && b.completed) return -1;
    return new Date(a.dueDate) - new Date(b.dueDate);
  });

  return (
    <div className="sch-view-todo-page">
      <div className="sch-view-todo-header">
        <button 
          className="sch-view-todo-back-btn" 
          onClick={handleBackClick}
        >
          <i className="fas fa-arrow-left"></i>
        </button>
        <h1 className="sch-view-todo-title">내 할 일 목록</h1>
      </div>

      <div className="sch-view-todo-stats">
        <div className="sch-view-todo-stat">
          <span className="sch-view-todo-stat-number">
            {todos.filter(todo => !todo.completed).length}
          </span>
          <span className="sch-view-todo-stat-label">대기중</span>
        </div>
        <div className="sch-view-todo-stat">
          <span className="sch-view-todo-stat-number">
            {todos.filter(todo => todo.completed).length}
          </span>
          <span className="sch-view-todo-stat-label">완료</span>
        </div>
        <div className="sch-view-todo-stat">
          <span className="sch-view-todo-stat-number">{todos.length}</span>
          <span className="sch-view-todo-stat-label">전체</span>
        </div>
      </div>

      <div className="sch-view-todo-content">
        <div className="sch-view-todo-list">
          {sortedTodos.map((todo) => (
            <div 
              key={todo.id} 
              className={`sch-view-todo-item ${todo.completed ? 'sch-view-todo-item--completed' : ''}`}
            >
              <div className="sch-view-todo-checkbox-container">
                <button
                  className={`sch-view-todo-checkbox ${todo.completed ? 'sch-view-todo-checkbox--checked' : ''}`}
                  onClick={() => toggleTodoComplete(todo.id)}
                >
                  {todo.completed && <i className="fas fa-check"></i>}
                </button>
              </div>
              
              <div className="sch-view-todo-details">
                <div className="sch-view-todo-main-info">
                  <h3 className="sch-view-todo-title-text">{todo.title}</h3>
                  <p className="sch-view-todo-description">{todo.description}</p>
                </div>
                
                <div className="sch-view-todo-meta">
                  <span className="sch-view-todo-category">{todo.category}</span>
                  <span 
                    className="sch-view-todo-priority"
                    style={{ color: getPriorityColor(todo.priority) }}
                  >
                    <i className="fas fa-flag"></i> {todo.priority}
                  </span>
                  <span className="sch-view-todo-due-date">
                    <i className="fas fa-calendar"></i> {formatDate(todo.dueDate)}
                  </span>
                </div>
                
                <div className="sch-view-todo-due-info">
                  <span 
                    className={`sch-view-todo-due-text ${getDaysUntilDue(todo.dueDate).includes('기한 지남') ? 'sch-view-todo-due-text--overdue' : ''}`}
                  >
                    {getDaysUntilDue(todo.dueDate)}
                  </span>
                </div>
              </div>

              <div className="sch-view-todo-actions">
                <button className="sch-view-todo-edit-btn">
                  <i className="fas fa-edit"></i>
                </button>
                <button className="sch-view-todo-delete-btn">
                  <i className="fas fa-trash"></i>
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

export default SchViewTodoPage;
