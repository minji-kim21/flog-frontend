import React from 'react';
import PropTypes from 'prop-types';
import './css/RecurrenceGrid.css';

const RecurrenceGrid = ({ options, selectedValue, onSelect }) => {
  return (
    <div className="recurrence-grid">
      {options.map((option) => (
        <div
          key={option}
          className={`recurrence-grid-item ${
            selectedValue === option ? 'selected' : ''
          }`}
          onClick={() => {
            console.log('RecurrenceGrid item clicked:', option);
            onSelect(option);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onSelect(option)}
        >
          {option}
        </div>
      ))}
    </div>
  );
};

RecurrenceGrid.propTypes = {
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedValue: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default RecurrenceGrid;