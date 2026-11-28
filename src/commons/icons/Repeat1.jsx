import * as React from "react";
const SvgRepeat1 = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5"}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 24 24"
  >
    <path
      fill={fillColor}
      fillRule="evenodd"
      d="M14.47 5.095a.75.75 0 0 1 1.06 0l2.25 2.25a.75.75 0 0 1 0 1.06l-2.25 2.25a.75.75 0 1 1-1.06-1.06l1.72-1.72-1.72-1.72a.75.75 0 0 1 0-1.06"
      clipRule="evenodd"
    />
    <path
      fill={fillColor}
      fillRule="evenodd"
      d="M6.748 7.125H16.5a.75.75 0 0 1 0 1.5H6.751a3.01 3.01 0 0 0-3.001 3.001v.749a.75.75 0 0 1-1.5 0v-.752a4.51 4.51 0 0 1 4.498-4.498M9.53 13.345a.75.75 0 0 1 0 1.06l-1.72 1.72 1.72 1.72a.75.75 0 1 1-1.06 1.06l-2.25-2.25a.75.75 0 0 1 0-1.06l2.25-2.25a.75.75 0 0 1 1.06 0"
      clipRule="evenodd"
    />
    <path
      fill={fillColor}
      fillRule="evenodd"
      d="M21 10.875a.75.75 0 0 1 .75.75v.752a4.51 4.51 0 0 1-4.498 4.498H7.5a.75.75 0 0 1 0-1.5h9.749a3.01 3.01 0 0 0 3.001-3.001v-.749a.75.75 0 0 1 .75-.75"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgRepeat1;
