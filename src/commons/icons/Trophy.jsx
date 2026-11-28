import * as React from "react";
const SvgTrophy = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5"}) => (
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
      clipPath="url(#trophy_svg__a)"
    >
      <path d="M7 8.5v5M4.5 13.5h5M3.5 5.5a3 3 0 0 1-3-3v-1H4v4zM10.5 5.5a3 3 0 0 0 3-3v-1H10v4z" />
      <path d="M10 5.5a3 3 0 1 1-6 0v-5h6z" />
    </g>
    <defs>
      <clipPath id="trophy_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgTrophy;
