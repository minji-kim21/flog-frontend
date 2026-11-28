import * as React from "react";
const SvgHealth = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5"}) => (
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
      clipPath="url(#health_svg__a)"
    >
      <path d="m7.847 3.75-4.58 4.49a2 2 0 0 0 0 2.83l1.26 1.26a2 2 0 0 0 2.83 0l4.49-4.58M11.347 1.25l3 3M9.847 5.75l3-3M3.897 11.7l-2.55 2.55M6.347 2.25l7 7" />
    </g>
    <defs>
      <clipPath id="health_svg__a">
        <path fill="#fff" d="M.847.75h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgHealth;
