import * as React from "react";
const SvgFood1 = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1"}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 15 15"
  >
    <g
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#food1_svg__a)"
    >
      <path d="M11.447 7.25c1.326 0 2.4-1.343 2.4-3s-1.074-3-2.4-3-2.4 1.343-2.4 3 1.075 3 2.4 3M11.447 7.25v7M4.347 1.25v13M6.847 1.25v2.5a2.5 2.5 0 0 1-2.5 2.5v0a2.5 2.5 0 0 1-2.5-2.5v-2.5" />
    </g>
    <defs>
      <clipPath id="food1_svg__a">
        <path fill="#fff" d="M.847.75h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgFood1;
