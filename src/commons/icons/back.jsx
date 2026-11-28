import * as React from "react";
const SvgBack = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 8 14"
  >
    <path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7.15.5 1 6.65a.48.48 0 0 0 0 .7l6.15 6.15"
    />
  </svg>
);
export default SvgBack;

