import * as React from "react";
const SvgWeb = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5"}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 14 15"
  >
    <g
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#web_svg__a)"
    >
      <path d="M7 14.25a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13M.5 7.75h13" />
      <path d="M9.5 7.75a11.22 11.22 0 0 1-2.5 6.5 11.22 11.22 0 0 1-2.5-6.5A11.22 11.22 0 0 1 7 1.25a11.22 11.22 0 0 1 2.5 6.5" />
    </g>
    <defs>
      <clipPath id="web_svg__a">
        <path fill="#fff" d="M0 .75h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgWeb;
