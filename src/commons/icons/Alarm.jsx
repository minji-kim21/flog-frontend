import * as React from "react";

const SvgAlarm = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none" }) => (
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
      clipPath="url(#alarm_svg__a)"
    >
      <path d="M7 .5a4.29 4.29 0 0 1 4.29 4.29c0 4.77 1.74 5.71 2.21 5.71H.5c.48 0 2.21-.95 2.21-5.71A4.29 4.29 0 0 1 7 .5M5.5 12.33a1.55 1.55 0 0 0 3 0" />
    </g>
    <defs>
      <clipPath id="alarm_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgAlarm;
