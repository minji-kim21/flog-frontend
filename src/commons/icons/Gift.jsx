import * as React from "react";
const SvgGift = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1"}) => (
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
      clipPath="url(#gift_svg__a)"
    >
      <path d="M13 3H2a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1M13 8v4.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8M7.5 3v10.5M10.5.5 7.5 3 4.5.5" />
    </g>
    <defs>
      <clipPath id="gift_svg__a">
        <path fill="#fff" d="M.5 0h14v14H.5z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgGift;
