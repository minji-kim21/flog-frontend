import * as React from "react";
const SvgChart1 = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 14 14"
  >
    <g
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#chart1_svg__a)"
    >
      <path d="M.5 13.5h13M4.5 13.5V.5h-4v13M8.5 13.5v-7h-4v7M12.5 13.5v-10h-4v10" />
    </g>
    <defs>
      <clipPath id="chart1_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgChart1;
