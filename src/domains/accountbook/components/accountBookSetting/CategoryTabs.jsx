import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import SvgBack from '../../../../commons/icons/back';

const CategoryTabs = ({ activeTab, onTabChange }) => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="position-relative mt-3 mb-3">
      <button
        onClick={handleGoBack}
        className="position-absolute start-1 text-secondary d-flex align-items-center"
        style={{
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
        }}
      >
        <SvgBack width="1em" height="1em" color="rgb(105, 105, 105)" />
      </button>
      <div className="d-flex justify-content-center gap-4">
        <span
          onClick={() => onTabChange('income')}
          className={activeTab === 'income' ? 'fw-bold text-dark' : 'text-secondary'}
          style={{ cursor: 'pointer' }}
        >
          입금
        </span>
        /
        <span
          onClick={() => onTabChange('expense')}
          className={activeTab === 'expense' ? 'fw-bold text-dark' : 'text-secondary'}
          style={{ cursor: 'pointer' }}
        >
          지출
        </span>
      </div>
    </div>
  );
};

CategoryTabs.propTypes = {
  activeTab: PropTypes.oneOf(['income', 'expense']).isRequired,
  onTabChange: PropTypes.func.isRequired,
};

export default CategoryTabs;
