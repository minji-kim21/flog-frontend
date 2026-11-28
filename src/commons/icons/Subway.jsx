import * as React from "react";
const SvgSubway = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5"}) => (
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
      d="M7.5 2.25A1.5 1.5 0 0 0 6 3.75v12a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5v-12a1.5 1.5 0 0 0-1.5-1.5zm-3 1.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z"
      clipRule="evenodd"
    />
    <path
      fill={color}
      fillRule="evenodd"
      d="M9 3.75A.75.75 0 0 1 9.75 3h4.5a.75.75 0 0 1 0 1.5h-4.5A.75.75 0 0 1 9 3.75M6.75 6.75A.75.75 0 0 0 6 7.5V9c0 .414.336.75.75.75h10.5A.75.75 0 0 0 18 9V7.5a.75.75 0 0 0-.75-.75zM4.5 7.5a2.25 2.25 0 0 1 2.25-2.25h10.5A2.25 2.25 0 0 1 19.5 7.5V9a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 9zM6.75 15a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0M14.25 15a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0M6 21.75a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H6.75a.75.75 0 0 1-.75-.75"
      clipRule="evenodd"
    />
    <path
      fill={color}
      fillRule="evenodd"
      d="M15.22 19.72a.75.75 0 0 1 1.06 0l2.25 2.25a.75.75 0 1 1-1.06 1.06l-2.25-2.25a.75.75 0 0 1 0-1.06M8.78 19.72a.75.75 0 0 1 0 1.06l-2.25 2.25a.75.75 0 0 1-1.06-1.06l2.25-2.25a.75.75 0 0 1 1.06 0"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgSubway;
