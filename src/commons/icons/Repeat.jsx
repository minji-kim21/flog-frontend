import * as React from "react";
const SvgRepeat = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 15 14"
  >
    <g
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#repect_svg__a)"
    >
      <path d="m9.75.5 2.5 2.5-2.5 2.5" />
      <path d="M1.25 6V4a1 1 0 0 1 1-1h10M5.75 13.5 3.25 11l2.5-2.5" />
      <path d="M14.25 8v2a1 1 0 0 1-1 1h-10" />
    </g>
    <defs>
      <clipPath id="repect_svg__a">
        <path fill="#fff" d="M.75 0h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgRepeat;
