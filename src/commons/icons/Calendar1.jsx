import * as React from "react";
const SvgCalendar1 = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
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
      d="M15 4V2zm0 0v2zm0 0h-4.5zM3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9zM3 10V6a2 2 0 0 1 2-2h2M7 2v4M21 10V6a2 2 0 0 0-2-2h-.5"
    />
  </svg>
);
export default SvgCalendar1;

