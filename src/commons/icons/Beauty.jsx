import * as React from "react";
const SvgBeauty = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 15 14"
  >
    <g
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#beaurty_svg__a)"
    >
      <path d="m2.71 4.93 11.31 6.52M3.27 5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5M2.71 9.07l11.31-6.52M3.27 13.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5" />
    </g>
    <defs>
      <clipPath id="beaurty_svg__a">
        <path fill="#fff" d="M.52 0h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgBeauty;
