import * as React from "react";
const SvgCake = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" })=> (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={color}
    viewBox="0 0 15 15"
  >
    <g
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#cake_svg__a)"
    >
      <path d="M13.347 6.25h-11a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1M3.847 4.25v-2M7.847 4.25v-2M11.847 4.25v-2" />
      <path d="M14.347 10.75h-.5a2 2 0 0 1-2-2 2 2 0 1 1-4 0 2 2 0 1 1-4 0 2 2 0 0 1-2 2h-.5" />
    </g>
    <defs>
      <clipPath id="cake_svg__a">
        <path fill="#fff" d="M.847.75h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgCake;
