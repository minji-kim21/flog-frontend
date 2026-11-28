import * as React from "react";
const SvgHome = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1"}) => (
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
      clipPath="url(#home_svg__a)"
    >
      <path d="M.5 7 7 .5 13.5 7M2.5 8.5v5h9v-5" />
    </g>
    <defs>
      <clipPath id="home_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgHome;
