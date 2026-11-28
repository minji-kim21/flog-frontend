import * as React from "react";
const SvgUtilityBill = ({ width = "1em", height = "1em", color = "currentColor", fillColor = "none", strokeWidth = "1"}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 23 21"
  >
    <path
      stroke={color}
      strokeWidth={strokeWidth}
      fillRule="evenodd"
      d="M6.356.112a.75.75 0 0 1 .73-.033L8.25.661 9.415.08a.75.75 0 0 1 .67 0l1.164.583 1.183-.584a.75.75 0 0 1 .67.002l1.149.58 1.152-.58a.75.75 0 0 1 .673 0l1.163.582 1.178-.584a.75.75 0 0 1 .668.001l1.165.582L21.415.08A.75.75 0 0 1 22.5.75v10.5H21V1.964l-.414.207a.75.75 0 0 1-.67 0l-1.167-.583-1.179.584a.75.75 0 0 1-.67-.001l-1.16-.582-1.153.58a.75.75 0 0 1-.675 0l-1.151-.58-1.181.583a.75.75 0 0 1-.669-.001L9.75 1.589l-1.165.582a.75.75 0 0 1-.67 0L7.5 1.964V14.25H6V.75a.75.75 0 0 1 .356-.638"
      clipRule="evenodd"
    />
    <path
      stroke={color}
      strokeWidth={strokeWidth}
      fillRule="evenodd"
      d="M21 16.5v-5.25h1.5v5.25A4.5 4.5 0 0 1 18 21H4.5c-.936 0-1.724-.153-2.372-.478a3.3 3.3 0 0 1-1.45-1.415C.066 17.98 0 16.477 0 15.003A1.493 1.493 0 0 1 1.503 13.5H14.25a.75.75 0 0 1 .75.75v2.25a3 3 0 0 0 6 0m-6.354 3a4.5 4.5 0 0 1-1.146-3V15h-12c0 1.524.092 2.646.497 3.393.186.344.44.605.805.789.378.19.917.318 1.698.318zM9 5.25a.75.75 0 0 1 .75-.75h9a.75.75 0 0 1 0 1.5h-9A.75.75 0 0 1 9 5.25M12 9a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5h-6A.75.75 0 0 1 12 9"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgUtilityBill;

