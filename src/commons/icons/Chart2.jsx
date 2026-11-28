import * as React from "react";
const SvgChart2 = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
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
      clipPath="url(#chart2_svg__a)"
    >
      <path d="m1.74 6.54 11.5-5.23M11.09.5l2.15.81-.8 2.15M13.75 13.51h-2.5v-7a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 .5.5zM8.75 13.51h-2.5v-5.5a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 .5.5zM3.75 13.51h-2.5v-4a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 .5.5z" />
    </g>
    <defs>
      <clipPath id="chart2_svg__a">
        <path fill="#fff" d="M.5 0h14v14H.5z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgChart2;
