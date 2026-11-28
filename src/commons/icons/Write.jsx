import * as React from "react";
const SvgWrite = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "0.7" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 14 14"
  >
    <g
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#write_svg__a)"
    >
      <path d="M.5 13.5h11M6.5 10l-3 .54L4 7.5 10.73.79a1 1 0 0 1 1.42 0l1.06 1.06a1 1 0 0 1 0 1.42z" />
    </g>
    <defs>
      <clipPath id="write_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgWrite;
