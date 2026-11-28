import * as React from "react";
const SvgBus = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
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
      clipPath="url(#bus_svg__a)"
    >
      <path d="M12.347 1.25h-9a1 1 0 0 0-1 1v9.5a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-9.5a1 1 0 0 0-1-1M4.347 12.75v1.5M11.347 12.75v1.5M2.347 7.75h11" />
      <path d="M4.847 10.75a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1M10.847 10.75a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" />
    </g>
    <defs>
      <clipPath id="bus_svg__a">
        <path fill="#fff" d="M.847.75h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgBus;
