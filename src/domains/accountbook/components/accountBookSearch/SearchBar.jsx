import React, { useState } from "react";
import SvgSearch1 from "../../../../commons/icons/Search1";

const SearchBar = ({ keyword, onChange }) => {
  return (
    <div className="row align-items-center mb-3 gap-2">
      <div className="col-auto">
        <SvgSearch1 width={20} height={20} />
      </div>
      <div className="col ps-2">
        <input
          type="text"
          className="form-control text-start"
          value={keyword}
          onChange={(e) => onChange(e.target.value)}
          style={{
            border: "none",
            backgroundColor: "#f5f5f5",
            fontSize: "0.7rem",
            color: "#333",
            borderRadius: "3rem",
            width: "101%",
            padding: "0.3rem 0.8rem",
            lineHeight: "1",
            height: "30px",
          }}
        />
      </div>
    </div>
  );
};

export default SearchBar;