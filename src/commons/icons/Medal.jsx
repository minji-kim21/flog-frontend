import * as React from "react";
const SvgMedal = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 24 24"
  >
    <path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      d="M14.272 10.445 18 2zm-4.956.187L5 2zm3.445-.584L8.836 2zM14.36 2l-1.04 2.5zM6 16a6 6 0 1 0 12 0 6 6 0 0 0-12 0"
    />
  </svg>
);
export default SvgMedal;

