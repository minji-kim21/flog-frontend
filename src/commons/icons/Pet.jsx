import * as React from "react";
const SvgPet = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1"}) => (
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
      clipPath="url(#pet_svg__a)"
    >
      <path d="M2.347 10.25c.553 0 1-.672 1-1.5s-.447-1.5-1-1.5-1 .672-1 1.5.448 1.5 1 1.5M5.347 5.75c.553 0 1-.672 1-1.5s-.447-1.5-1-1.5-1 .672-1 1.5.448 1.5 1 1.5M10.347 5.75c.553 0 1-.672 1-1.5s-.447-1.5-1-1.5-1 .672-1 1.5.448 1.5 1 1.5M13.347 10.25c.553 0 1-.672 1-1.5s-.447-1.5-1-1.5-1 .672-1 1.5.448 1.5 1 1.5M10.847 10.75c0 1.38-1.62 2-3 2s-3-.62-3-2 1-3.5 3-3.5 3 2.12 3 3.5" />
    </g>
    <defs>
      <clipPath id="pet_svg__a">
        <path fill="#fff" d="M.847.75h14v14h-14z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgPet;
