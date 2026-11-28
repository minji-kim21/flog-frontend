import * as React from "react";
const SvgMask = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5"}) => (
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
      clipPath="url(#mask_svg__a)"
    >
      <path d="M2.617 9.25a5.9 5.9 0 0 1-1.27-3.66V2.33a9.65 9.65 0 0 1 8.87 0" />
      <path d="M8.637 14.19a2.27 2.27 0 0 1-2-.51v0a6.66 6.66 0 0 1-2.11-6.67l.73-2.92a9.88 9.88 0 0 1 9.09 2.28l-.73 2.91a6.67 6.67 0 0 1-4.98 4.91" />
      <path d="M6.457 7.26a1 1 0 0 1 1-.27 1 1 0 0 1 .73.69M10.417 8.25a1 1 0 0 1 1.7.43" />
    </g>
    <defs>
      <clipPath id="mask_svg__a">
        <path fill="#fff" d="M.847.75h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgMask;
