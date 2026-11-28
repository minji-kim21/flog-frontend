import * as React from "react";
const SvgSalary = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 14 14"
  >
    <g
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      clipPath="url(#money_svg__a)"
    >
      <path d="M7 10.02v1.01M7 5.01v.94M7 13.49c3.5 0 6-1.24 6-4 0-3-1.5-5-4.5-6.5l1.18-1.52a.66.66 0 0 0-.56-1H4.88a.66.66 0 0 0-.56 1L5.5 3C2.5 4.51 1 6.51 1 9.51c0 2.74 2.5 3.98 6 3.98" />
      <path d="M6 9.56A1.24 1.24 0 0 0 7 10a1.12 1.12 0 0 0 1.19-1A1.12 1.12 0 0 0 7 8a1.12 1.12 0 0 1-1.19-1A1.11 1.11 0 0 1 7 6a1.26 1.26 0 0 1 1 .4" />
    </g>
    <defs>
      <clipPath id="money_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgSalary;
