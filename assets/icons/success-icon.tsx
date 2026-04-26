import * as React from "react";

type SuccessIconProps = React.SVGProps<SVGSVGElement>;

const SuccessIcon: React.FC<SuccessIconProps> = (props) => (
  <svg
    width={48}
    height={48}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M43.6003 19.9982C44.5136 24.4806 43.8627 29.1406 41.7561 33.2012C39.6495 37.2617 36.2144 40.4774 32.0239 42.3118C27.8333 44.1462 23.1405 44.4886 18.7281 43.2819C14.3156 42.0751 10.4503 39.3921 7.77657 35.6803C5.10287 31.9685 3.78245 27.4524 4.03553 22.8849C4.2886 18.3174 6.09986 13.9747 9.16725 10.581C12.2346 7.18735 16.3728 4.94782 20.8915 4.2359C25.4103 3.52398 30.0365 4.3827 33.9988 6.66887"
      stroke="#00A63E"
      strokeWidth={3.99981}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.999 21.9993L23.9987 27.999L43.9978 8"
      stroke="#00A63E"
      strokeWidth={3.99981}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default SuccessIcon;
