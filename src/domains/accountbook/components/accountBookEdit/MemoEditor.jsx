import React from 'react';
import PropTypes from 'prop-types';
import './css/MemoEditor.css';
import SvgWrite from '../../../../commons/icons/Write';

const MemoEditor = ({ memo, onChange }) => {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className="row align-items-start mb-3 memo-editor">
      <div className="col-auto">
        <SvgWrite width={20} height={20} strokeWidth='1'/>
      </div>
      <div className="col">
        <input
          type="text"
          className="custom-memo-input"
          value={memo}
          onChange={handleChange}
          placeholder="메모"
        />
      </div>
    </div>
  );
};

MemoEditor.propTypes = {
  memo: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default MemoEditor;