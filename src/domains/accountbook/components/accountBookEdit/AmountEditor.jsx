import React from 'react';
import PropTypes from 'prop-types';
import './css/AmountEditor.css';
import SvgMoney from '../../../../commons/icons/Money';

const AmountEditor = ({ amount, onChange }) => {
  const handleChange = (e) => {
    const rawValue = e.target.value;
    // 입력값에서 쉼표(,)를 제거하고 숫자만 남깁니다.
    const numericValue = parseInt(rawValue.replace(/,/g, ''), 10);

    // 사용자가 모든 숫자를 지우면 NaN이 될 수 있으므로, 그럴 땐 0으로 처리합니다.
    if (!isNaN(numericValue)) {
      onChange(numericValue);
    } else {
      onChange(0);
    }
  };

  return (
    <div className="row align-items-start mb-3 amount-editor">
      <div className="col-auto">
       <SvgMoney width={20} height={20} />
      </div>
      <div className="col">
        <input
          type="text"
          className="custom-amount-input"
          value={amount.toLocaleString()}
          onChange={handleChange}
          placeholder="금액"
        />
      </div>

    </div>
  );
};

AmountEditor.propTypes = {
  amount: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default AmountEditor;
