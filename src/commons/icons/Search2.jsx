import * as React from "react";
const SvgSearch2 = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      fill={color}
      fillRule="evenodd"
      d="M5.856 3.617A8.114 8.114 0 1 1 14.87 17.11 8.114 8.114 0 0 1 5.856 3.617m4.508.133a6.614 6.614 0 1 0 6.613 6.614M10.364 3.75a6.614 6.614 0 0 1 6.613 6.614"
      clipRule="evenodd"
    />
    <path
      fill={color}
      fillRule="evenodd"
      d="M15.327 15.327a.75.75 0 0 1 1.06 0l5.143 5.143a.75.75 0 1 1-1.06 1.06l-5.143-5.142a.75.75 0 0 1 0-1.061"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgSearch2;
