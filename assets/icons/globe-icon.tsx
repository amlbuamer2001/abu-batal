import * as React from "react";

type GlobeIconProps = React.SVGProps<SVGSVGElement>;

const GlobeIcon: React.FC<GlobeIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z"
      stroke="currentColor"
      strokeWidth={1.33333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1.66667 10H18.3333"
      stroke="currentColor"
      strokeWidth={1.33333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 1.66667C12.0844 3.94863 13.2688 6.91003 13.3333 10C13.2688 13.09 12.0844 16.0514 10 18.3333C7.91558 16.0514 6.73117 13.09 6.66667 10C6.73117 6.91003 7.91558 3.94863 10 1.66667Z"
      stroke="currentColor"
      strokeWidth={1.33333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default GlobeIcon;
