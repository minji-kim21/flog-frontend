import React from "react";
import Write from "../../../../commons/icons/Write";

const MemoInput = ({ memo, onChange }) => {
  return (
    <div className="row align-items-center mb-2 gap-2">
      <div className="col-auto">
        <Write width={20} height={20} strokeWidth="1" />
      </div>
      <div className="col ps-0">
        <input
          id="memoInput"
          type="text"
          className="form-control text-start"
          placeholder="메모를 입력하세요"
          value={memo}
          onChange={(e) => onChange(e.target.value)}
          style={{
            border: "none",
            backgroundColor: "transparent",
            fontSize: "1rem",
            color: "rgb(105, 105, 105)",
          }}
        />
      </div>
    </div>
  );
};

export default MemoInput;