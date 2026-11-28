import * as React from "react";
const SvgCheck = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5", fill = "none" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 24 24"
  >
    <path
      stroke={color}
      strokeWidth={strokeWidth}
      fill={color}
      d="M21.03 5.72a.75.75 0 0 1 0 1.06l-11.5 11.5a.747.747 0 0 1-1.072-.012l-5.5-5.75a.75.75 0 1 1 1.084-1.036l4.97 5.195L19.97 5.72a.75.75 0 0 1 1.06 0"
    />
  </svg>
);
export default SvgCheck;

