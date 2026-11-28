import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import '../css/ViewNavigationFab.css';

const ViewNavigationFab = ({ className = '' }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const navigationOptions = [
    {
      id: 'schedule',
      label: '일정 목록',
      icon: '📅',
      path: '/schedule/view-schedules'
    },
    {
      id: 'diary',
      label: '일기 목록',
      icon: '📔',
      path: '/schedule/view-diary'
    },
    {
      id: 'todo',
      label: '할일 목록',
      icon: '✅',
      path: '/schedule/view-todo'
    }
  ];

  const handleToggle = () => {
    console.log('ViewNav Toggle clicked, current isOpen:', isOpen);
    console.log('ViewNav Setting isOpen to:', !isOpen);
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <>
      <div className={`view-navigation-fab ${className} ${isOpen ? 'open' : ''}`}>
        {/* Option buttons */}
        <div className="view-navigation-fab__options">
          {navigationOptions.map((option, index) => (
            <div 
              key={option.id}
              className="view-navigation-fab__option"
              style={{ 
                transitionDelay: isOpen ? `${index * 50}ms` : `${(navigationOptions.length - index - 1) * 50}ms`
              }}
            >
              <button
                className="view-navigation-fab__option-button"
                onClick={() => handleOptionClick(option.path)}
                title={option.label}
              >
                {option.label}
              </button>
            </div>
          ))}
        </div>

        {/* Main FAB button */}
        <button 
          className="view-navigation-fab__main-button"
          onClick={handleToggle}
          title={isOpen ? '닫기' : '목록보기'}
        >
          목록보기 <span className="view-navigation-fab__main-icon">☰</span>
        </button>
      </div>
    </>
  );
};

ViewNavigationFab.propTypes = {
  className: PropTypes.string,
};

export default ViewNavigationFab;