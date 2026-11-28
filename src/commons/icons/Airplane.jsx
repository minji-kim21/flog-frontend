import * as React from "react";
const SvgAirplane = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 15 15"
  >
    <g clipPath="url(#airplane_svg__a)">
      <path
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.237 11.36h-1.45a1.45 1.45 0 0 1 0-2.89h2.3l1.48-1.48-4.06-2.5a1.45 1.45 0 0 1-.52-1.91 1.47 1.47 0 0 1 2-.77l5.3 2.45 2.56-2.59a1.47 1.47 0 1 1 2.08 2.08l-2.59 2.56 2.45 5.35a1.46 1.46 0 0 1-.77 1.95 1.45 1.45 0 0 1-1.91-.52l-2.5-4.06-1.48 1.48v2.3a1.45 1.45 0 0 1-2.89 0z"
      />
    </g>
    <defs>
      <clipPath id="airplane_svg__a">
        <path fill="#fff" d="M.847.75h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgAirplane;
