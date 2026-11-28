import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import '../css/MultiOptionFab.css';

const MultiOptionFab = ({ className = '' }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const fabOptions = [
    {   
      id: 'schedule',
      label: '일정 추가',
      icon: '📅',
      path: '/schedule/create'
    },
    {
      id: 'diary',
      label: '일기 작성',
      icon: '📔',
      path: '/schedule/diary/create'
    },
    {
      id: 'todo',
      label: '할일 추가',
      icon: '✅',
      path: '/schedule/todo/create'
    }
  ];

  const handleToggle = () => {
    console.log('Toggle clicked, current isOpen:', isOpen);
    console.log('Setting isOpen to:', !isOpen);
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <>
      <div className={`multi-option-fab ${className} ${isOpen ? 'open' : ''}`}>
        {console.log('Render - isOpen:', isOpen, 'className:', `multi-option-fab ${className} ${isOpen ? 'open' : ''}`)}
        {/* Option buttons */}
        <div className="multi-option-fab__options">
          {fabOptions.map((option, index) => (
            <div 
              key={option.id}
              className="multi-option-fab__option"
              style={{ 
                transitionDelay: isOpen ? `${index * 50}ms` : `${(fabOptions.length - index - 1) * 50}ms`
              }}
            >
              <button
                className="multi-option-fab__option-button"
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
          className="multi-option-fab__main-button"
          onClick={handleToggle}
          title={isOpen ? '닫기' : '추가하기'}
        >
          추가하기 <span className="multi-option-fab__main-icon">+</span>
        </button>
      </div>
    </>
  );
};

MultiOptionFab.propTypes = {
  className: PropTypes.string,
};

export default MultiOptionFab;