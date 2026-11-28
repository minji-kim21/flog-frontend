import * as React from "react";
const SvgCrown2 = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 24 24"
  >
    <path stroke="#000" d="M.5.5h23v23H.5z" />
    <path
      fill={fillColor}
      stroke={color}
      strokeWidth={strokeWidth}
      d="M21 21.707H3a3 3 0 0 1-3-3V2.293l6 6 6-6 6 6 6-6v16.414a3 3 0 0 1-3 3M2 7.12v11.586a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V7.12l-4 4-6-6-6 6z"
    />
  </svg>
);
export default SvgCrown2;
