import * as React from "react";
const SvgAssetEdit = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "0.8" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill={fillColor}
    viewBox="0 0 14 14"
  >
    <path
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12.5.5h-11a1 1 0 0 0-1 1V11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V1.5a1 1 0 0 0-1-1"
    />
    <path
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.5 8a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5M8.5 3.25V4.5M8.5 8v1.25M11.5 6.25h-1.25M6.75 6.25H5.5M10.62 4.13l-.88.88M7.26 7.49l-.88.88M10.62 8.37l-.88-.88M7.26 5.01l-.88-.88M3 4.5V8M2 12v1.5M11.5 12v1.5"
    />
  </svg>
);
export default SvgAssetEdit;

