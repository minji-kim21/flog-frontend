import * as React from "react";
const SvgDotdotdot = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      fillRule="evenodd"
      d="M12 11.25a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5M9.75 12a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0M19.5 11.25a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m-2.25.75a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0M4.5 11.25a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5M2.25 12a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgDotdotdot;
