import * as React from "react";
const SvgSearch = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5"}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 14 14"
  >
    <g
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#search_svg__a)"
    >
      <path d="M9 9.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9" />
      <path d="M10.25 3.67a1.5 1.5 0 0 0-2.31-.23M.5 13.5l5.58-5.07" />
    </g>
    <defs>
      <clipPath id="search_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgSearch;
