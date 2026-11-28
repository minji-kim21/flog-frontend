import * as React from "react";
const SvgPageScan = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1.5", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 24 24" fill={fillColor} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21.5 12H18c-1.1 0-2-.9-2-2V4.5" />
    <path d="M18 4.5L21.5 8" />
    <path d="M4 22h16a2 2 0 0 0 2-2V8l-6-6H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2Z" />
    <path d="M9 12h6" />
    <path d="M9 16h6" />
    <path d="M9 8h2" />
  </svg>
);
export default SvgPageScan;