import * as React from "react";
const SvgHouse = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1"}) => (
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
      clipPath="url(#house_svg__a)"
    >
      <path d="M9 13.5H1V4L5 .5 9 4zM9 13.5h5v-7H9M5 13.5v-2M3.5 8.5h3M3.5 5.5h3" />
    </g>
    <defs>
      <clipPath id="house_svg__a">
        <path fill="#fff" d="M.5 0h14v14H.5z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgHouse;
