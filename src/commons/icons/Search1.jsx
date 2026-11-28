import * as React from "react";
const SvgSearch1 = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 14 14"
  >
    <g
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#search1_svg__a)"
    >
      <path d="M5.92 11.34A5.42 5.42 0 1 0 5.92.5a5.42 5.42 0 0 0 0 10.84M13.5 13.5 9.75 9.75" />
    </g>
    <defs>
      <clipPath id="search1_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgSearch1;
