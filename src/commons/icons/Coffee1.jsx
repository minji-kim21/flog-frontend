import * as React from "react";
const SvgCoffee = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1" }) => (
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
      clipPath="url(#cofee_svg__a)"
    >
      <path d="M2.847 4.75h8a.5.5 0 0 1 .5.5v4.5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-4.5a.5.5 0 0 1 .5-.5M1.347 14.25h13M11.347 5.75h1a2 2 0 0 1 0 4h-1M3.847 1.25v1M8.847 1.25v1M6.347 1.25v1" />
    </g>
    <defs>
      <clipPath id="cofee_svg__a">
        <path fill="#fff" d="M.847.75h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgCoffee;
