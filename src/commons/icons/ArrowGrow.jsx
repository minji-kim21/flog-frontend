import * as React from "react";
const SvgArrowGrow = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "0.1" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 24 24"
    
  >
    <g fill={color} stroke={color} strokeWidth={strokeWidth} clipPath="url(#arrow-grow_svg__a)">
      <path d="M2 20.976v-21H0v21a3 3 0 0 0 3 3h21v-2H3a1 1 0 0 1-1-1" />
      <path d="M22.5 3.976H17l2.793 2.793-4.293 4.293-2-2-7.219 7.22L7.7 17.7l5.805-5.8 2 2 5.707-5.707L24 10.976v-5.5a1.5 1.5 0 0 0-1.5-1.5" />
    </g>
    <defs>
      <clipPath id="arrow-grow_svg__a">
        <path fill="#fff" d="M0 0h24v24H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgArrowGrow;
