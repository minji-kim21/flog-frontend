import * as React from "react";
const SvgMoney1 = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1"}) => (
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
      clipPath="url(#money1_svg__a)"
    >
      <path d="M9.5 7.5c2.485 0 4.5-.895 4.5-2s-2.015-2-4.5-2-4.5.895-4.5 2 2.015 2 4.5 2" />
      <path d="M5 5.5v6c0 1.1 2 2 4.5 2s4.5-.9 4.5-2v-6" />
      <path d="M14 8.5c0 1.1-2 2-4.5 2S5 9.6 5 8.5M9.4 1.5a6.77 6.77 0 0 0-3.9-1C3.01.5 1 1.4 1 2.5c0 .59.58 1.12 1.5 1.5" />
      <path d="M2.5 10C1.58 9.62 1 9.09 1 8.5v-6" />
      <path d="M2.5 7C1.58 6.62 1 6.09 1 5.5" />
    </g>
    <defs>
      <clipPath id="money1_svg__a">
        <path fill="#fff" d="M.5 0h14v14H.5z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgMoney1;
