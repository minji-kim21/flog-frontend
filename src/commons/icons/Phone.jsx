import * as React from "react";
const SvgPhone = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5"})=> (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 15 15"
  >
    <g clipPath="url(#phone_svg__a)">
      <path
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.607 13.75a3.19 3.19 0 0 0 4-.44l.45-.44a1.08 1.08 0 0 0 0-1.51l-1.91-1.89a1.07 1.07 0 0 0-1.5 0v0a1.08 1.08 0 0 1-1.51 0l-3-3a1.06 1.06 0 0 1 0-1.51v0a1.07 1.07 0 0 0 0-1.5l-1.9-1.9a1.08 1.08 0 0 0-1.51 0l-.44.45a3.19 3.19 0 0 0-.44 4 28.9 28.9 0 0 0 7.76 7.74"
      />
    </g>
    <defs>
      <clipPath id="phone_svg__a">
        <path fill="#fff" d="M.847.75h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgPhone;
