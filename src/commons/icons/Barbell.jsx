import * as React from "react";
const SvgBarbell = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 24 24"
  >
    <path
      fill={color}
      fillRule="evenodd"
      d="M1.5 12a.75.75 0 0 1 .75-.75h19.5a.75.75 0 0 1 0 1.5H2.25A.75.75 0 0 1 1.5 12"
      clipRule="evenodd"
    />
    <path
      fill={color}
      fillRule="evenodd"
      d="M17.25 6.75a1.5 1.5 0 0 1 3 0v10.5a1.5 1.5 0 0 1-3 0zM3.75 6.75a1.5 1.5 0 1 1 3 0v10.5a1.5 1.5 0 0 1-3 0zM.75 9.375a1.125 1.125 0 0 1 2.25 0v5.25a1.125 1.125 0 0 1-2.25 0zM21 9.375a1.125 1.125 0 0 1 2.25 0v5.25a1.125 1.125 0 0 1-2.25 0z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgBarbell;
