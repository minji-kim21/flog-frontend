import * as React from "react";
const SvgMyPage = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none" }) => (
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
      clipPath="url(#myPage_svg__a)"
    >
      <path d="M7 7A3.25 3.25 0 1 0 7 .5 3.25 3.25 0 0 0 7 7M13.18 13.5a6.49 6.49 0 0 0-12.36 0z" />
    </g>
    <defs>
      <clipPath id="myPage_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgMyPage;
