import * as React from "react";
const SvgCart = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1" }) => (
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
      clipPath="url(#cart_svg__a)"
    >
      <path d="M14 .5h-2.5l-.87 8.65a1 1 0 0 1-1 .85h-6.3a1 1 0 0 1-1-.68L1 5.32a1 1 0 0 1 .14-.9A1 1 0 0 1 2 4h9.15M3.5 13.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1M10 13.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" />
    </g>
    <defs>
      <clipPath id="cart_svg__a">
        <path fill="#fff" d="M.5 0h14v14H.5z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgCart;
