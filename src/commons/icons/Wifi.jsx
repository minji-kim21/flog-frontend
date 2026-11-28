import * as React from "react";
const SvgWifi = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1"}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 14 15"
  >
    <path
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 13a1.31 1.31 0 1 0 0-2.62A1.31 1.31 0 0 0 7 13M4.53 8.75a3.49 3.49 0 0 1 5 0M2.36 7.06a6.55 6.55 0 0 1 9.29 0"
    />
    <path
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M.5 5.2a9.19 9.19 0 0 1 13 0"
    />
  </svg>
);
export default SvgWifi;
