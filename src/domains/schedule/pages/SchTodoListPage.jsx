import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNavigation from "../../../commons/components/TopNavigation";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import { schTodoService } from "../services/schTodoService";
import '../css/SchTodoListPage.css';

const SchTodoListPage = () => {
  const navigate = useNavigate();
  const userId = 1;
  
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const response = await schTodoService.getTodos(userId);
      
      if (response.result === 'success' && response.data) {
        setTodos(response.data);
      } else {
        setTodos([]);
      }
    } catch (error) {
      console.error('Error loading todos:', error);
      setTodos([]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTodo = async (todoId, currentStatus) => {
    try {
      const response = await schTodoService.toggleTodo(userId, todoId);
      
      if (response.result === 'success') {
        setTodos(todos.map(todo =>
          todo.id === todoId
            ? { ...todo, isCompleted: !currentStatus }
            : todo
        ));
      } else {
        alert('할일 상태 변경에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error toggling todo:', error);
      alert('할일 상태 변경 중 오류가 발생했습니다.');
    }
  };

  const handleDeleteTodo = async (todoId) => {
    if (!window.confirm('정말로 이 할일을 삭제하시겠습니까?')) {
      return;
    }

    try {
      const response = await schTodoService.deleteTodo(userId, todoId);
      
      if (response.result === 'success') {
        setTodos(todos.filter(todo => todo.id !== todoId));
        alert('할일이 성공적으로 삭제되었습니다.');
      } else {
        alert('할일 삭제에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error deleting todo:', error);
      alert('할일 삭제 중 오류가 발생했습니다.');
    }
  };

  const handleEditTodo = (todo) => {
    navigate(`/schedule/todo/edit/${todo.id}`, { state: { todo } });
  };

  const getPriorityInfo = (priority) => {
    const priorityMap = {
      low: { emoji: '🟢', label: '낮음', color: '#4caf50' },
      medium: { emoji: '🟡', label: '보통', color: '#ff9800' },
      high: { emoji: '🔴', label: '높음', color: '#f44336' }
    };
    return priorityMap[priority] || priorityMap.medium;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return '오늘';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return '내일';
    } else {
      return date.toLocaleDateString('ko-KR', {
        month: 'short',
        day: 'numeric',
        weekday: 'short'
      });
    }
  };

  const isOverdue = (dueDate, isCompleted) => {
    if (isCompleted) return false;
    const today = new Date();
    const due = new Date(dueDate);
    return due < today;
  };

  const filterTodos = (todos) => {
    let filtered = todos;

    if (filter === 'pending') {
      filtered = filtered.filter(todo => !todo.isCompleted);
    } else if (filter === 'completed') {
      filtered = filtered.filter(todo => todo.isCompleted);
    }

    if (searchTerm) {
      filtered = filtered.filter(todo =>
        todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        todo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        todo.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered.sort((a, b) => {
      if (sortBy === 'dueDate') {
        return new Date(a.dueDate) - new Date(b.dueDate);
      } else if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      } else if (sortBy === 'created') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });

    return filtered;
  };

  const filteredTodos = filterTodos(todos);
  const completedCount = todos.filter(todo => todo.isCompleted).length;
  const pendingCount = todos.filter(todo => !todo.isCompleted).length;

  return (
    <div className="container">
      <TopNavigation />
      <div className="sch-todo-list-page__content">
        <div className="sch-todo-list-page__header">
          <h1 className="sch-todo-list-page__title">할일 목록</h1>
          <button
            className="sch-todo-list-page__add-button"
            onClick={() => navigate('/schedule/todo/create')}
          >
            + 새 할일
          </button>
        </div>

        <div className="sch-todo-list-page__stats">
          <div className="sch-todo-list-page__stat">
            <span className="sch-todo-list-page__stat-number">{pendingCount}</span>
            <span className="sch-todo-list-page__stat-label">남은 할일</span>
          </div>
          <div className="sch-todo-list-page__stat">
            <span className="sch-todo-list-page__stat-number">{completedCount}</span>
            <span className="sch-todo-list-page__stat-label">완료된 할일</span>
          </div>
          <div className="sch-todo-list-page__stat">
            <span className="sch-todo-list-page__stat-number">{todos.length}</span>
            <span className="sch-todo-list-page__stat-label">전체 할일</span>
          </div>
        </div>

        <div className="sch-todo-list-page__filters">
          <div className="sch-todo-list-page__filter-group">
            <label className="sch-todo-list-page__filter-label">필터</label>
            <select
              className="sch-todo-list-page__filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">전체</option>
              <option value="pending">진행중</option>
              <option value="completed">완료</option>
            </select>
          </div>

          <div className="sch-todo-list-page__filter-group">
            <label className="sch-todo-list-page__filter-label">정렬</label>
            <select
              className="sch-todo-list-page__filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="dueDate">마감일순</option>
              <option value="priority">우선순위순</option>
              <option value="created">생성일순</option>
            </select>
          </div>

          <div className="sch-todo-list-page__filter-group">
            <label className="sch-todo-list-page__filter-label">검색</label>
            <input
              type="text"
              className="sch-todo-list-page__search-input"
              placeholder="제목이나 내용으로 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="sch-todo-list-page__list-container">
          {loading ? (
            <div className="sch-todo-list-page__loading">
              <div className="sch-todo-list-page__loading-spinner"></div>
              <p>할일을 불러오는 중...</p>
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="sch-todo-list-page__empty">
              <div className="sch-todo-list-page__empty-icon">📝</div>
              <h3>할일이 없습니다</h3>
              <p>
                {searchTerm || filter !== 'all' 
                  ? '검색 조건에 맞는 할일이 없습니다.' 
                  : '첫 번째 할일을 추가해보세요!'
                }
              </p>
              <button
                className="sch-todo-list-page__empty-button"
                onClick={() => navigate('/schedule/todo/create')}
              >
                할일 추가하기
              </button>
            </div>
          ) : (
            <div className="sch-todo-list-page__list">
              {filteredTodos.map((todo) => {
                const priorityInfo = getPriorityInfo(todo.priority);
                const overdue = isOverdue(todo.dueDate, todo.isCompleted);
                
                return (
                  <div 
                    key={todo.id} 
                    className={`sch-todo-list-page__item ${todo.isCompleted ? 'completed' : ''} ${overdue ? 'overdue' : ''}`}
                  >
                    <div className="sch-todo-list-page__item-main">
                      <div className="sch-todo-list-page__item-checkbox-container">
                        <input
                          type="checkbox"
                          className="sch-todo-list-page__item-checkbox"
                          checked={todo.isCompleted}
                          onChange={() => handleToggleTodo(todo.id, todo.isCompleted)}
                        />
                      </div>
                      
                      <div className="sch-todo-list-page__item-content">
                        <div className="sch-todo-list-page__item-header">
                          <h3 className="sch-todo-list-page__item-title">{todo.title}</h3>
                          <div className="sch-todo-list-page__item-meta">
                            <span 
                              className="sch-todo-list-page__item-priority"
                              style={{ color: priorityInfo.color }}
                            >
                              {priorityInfo.emoji} {priorityInfo.label}
                            </span>
                            <span className="sch-todo-list-page__item-category">{todo.category}</span>
                          </div>
                        </div>
                        
                        {todo.description && (
                          <p className="sch-todo-list-page__item-description">
                            {todo.description}
                          </p>
                        )}
                        
                        <div className="sch-todo-list-page__item-footer">
                          <span className={`sch-todo-list-page__item-date ${overdue ? 'overdue' : ''}`}>
                            📅 {formatDate(todo.dueDate)}
                            {overdue && <span className="sch-todo-list-page__overdue-badge">지연</span>}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="sch-todo-list-page__item-actions">
                      <button
                        className="sch-todo-list-page__action-button sch-todo-list-page__action-button--edit"
                        onClick={() => handleEditTodo(todo)}
                      >
                        수정
                      </button>
                      <button
                        className="sch-todo-list-page__action-button sch-todo-list-page__action-button--delete"
                        onClick={() => handleDeleteTodo(todo.id)}
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
};

export default SchTodoListPage;
