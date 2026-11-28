import React from "react";
import Money from "../../../../commons/icons/Money";

const AmountInput = ({ amount, onChange }) => {
  return (
    <div className="row align-items-center mb-2 gap-2">
      <div className="col-auto">
        <Money width={20} height={20} />
      </div>
      <div className="col ps-0">
        <input
          id="amountInput"
          type="number"
          className="form-control text-start"
          placeholder="금액을 입력하세요"
          value={amount}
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

export default AmountInput;