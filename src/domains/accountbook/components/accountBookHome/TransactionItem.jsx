import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getCategoryIcon } from '../services/categoryIcons';
import './css/TransactionItem.css';

const TransactionItem = ({ id, categoryName, categoryIcon, categoryColor, memo, amount, type, isRecurring, recurrenceType }) => {
  // 카테고리 정보를 직접 사용
  const displayCategoryName = categoryName || '미분류';
  const displayCategoryColor = categoryColor || '#888888';

  const IconComponent = getCategoryIcon(categoryIcon);

  return (
    <li className="transaction-item">
      <Link to={`/accountbook/edit/${id}`} className="text-decoration-none text-inherit">
        <div className="row align-items-center py-1">
          <div className="col-2">
            <div className="icon-container">
              <IconComponent width={30} height={30} color="rgb(105, 105, 105)" />
            </div>
          </div>
          <div className="col flex-grow-1 text-start">
            {memo && <div className="memo">{memo}</div>}
            <div className="category-name">
              {displayCategoryName}
            </div>
          </div>
          <div className="col amount-col ms-auto text-end">
            <span className={`amount ${type?.toLowerCase()}`}>
              {type?.toLowerCase() === 'income' ? '+' : '-'}
              {amount.toLocaleString()}원
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
};

TransactionItem.propTypes = {
  id: PropTypes.number.isRequired,
  categoryName: PropTypes.string,
  categoryIcon: PropTypes.string,
  categoryColor: PropTypes.string,
  memo: PropTypes.string,
  amount: PropTypes.number.isRequired,
  type: PropTypes.oneOfType([
    PropTypes.oneOf(['income', 'expense']),
    PropTypes.oneOf(['INCOME', 'EXPENSE'])
  ]).isRequired,
};

export default TransactionItem;