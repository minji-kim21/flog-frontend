import * as React from "react";
const SvgHobby = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1"}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 16 17"
  >
    <path
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5.09 2.94a2 2 0 0 1 .6 1.33l1.83-1.82a.67.67 0 0 1 1 0L10 3.99a2.2 2.2 0 0 0-.57.4 2.06 2.06 0 0 0 2.91 2.91 2.2 2.2 0 0 0 .4-.57l1.56 1.54a.67.67 0 0 1 0 1l-1.82 1.79a2.05 2.05 0 1 1-2.17 2.17l-1.83 1.82a.67.67 0 0 1-1 0L6 13.51a2.2 2.2 0 0 0 .57-.4 2.065 2.065 0 1 0-3.33-2.34L1.7 9.23a.67.67 0 0 1 0-1l1.82-1.79a2 2 0 0 1-1.33-.6 2.05 2.05 0 0 1 2.9-2.9"
    />
  </svg>
);
export default SvgHobby;
