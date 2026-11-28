import * as React from "react";
const SvgCalendar = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none" }) => (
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
      clipPath="url(#calendar_svg__a)"
    >
      <path d="M1.5 2.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2M3.5.5v4M10.5.5v4M3.5 2.5h5" />
      <path d="M3.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1M7 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1M10.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1M3.5 11a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" />
    </g>
    <defs>
      <clipPath id="calendar_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgCalendar;
