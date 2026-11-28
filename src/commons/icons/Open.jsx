import * as React from "react";
const SvgOpen = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 15 8"
  >
    <path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14 7 7.85.85a.48.48 0 0 0-.7 0L1 7"
    />
  </svg>
);
export default SvgOpen;

