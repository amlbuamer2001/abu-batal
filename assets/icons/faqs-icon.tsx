import * as React from "react";
type FaqsIconProps = React.SVGProps<SVGSVGElement>;
const FaqsIcon: React.FC<FaqsIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9.99428 18.323C14.594 18.323 18.3228 14.5942 18.3228 9.99453C18.3228 5.39482 14.594 1.66602 9.99428 1.66602C5.39457 1.66602 1.66577 5.39482 1.66577 9.99453C1.66577 14.5942 5.39457 18.323 9.99428 18.323Z"
      stroke="currentColor"
      strokeWidth={1.6657}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.57056 7.4956C7.76636 6.93898 8.15285 6.46962 8.66155 6.17065C9.17026 5.87167 9.76836 5.76239 10.3499 5.86214C10.9315 5.96189 11.459 6.26425 11.839 6.71566C12.219 7.16707 12.427 7.7384 12.4261 8.32845C12.4261 9.99416 9.92753 10.827 9.92753 10.827"
      stroke="currentColor"
      strokeWidth={1.6657}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.99414 14.1582H10.0025"
      stroke="currentColor"
      strokeWidth={1.6657}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default FaqsIcon;
