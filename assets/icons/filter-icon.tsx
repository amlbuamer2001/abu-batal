import * as React from "react";
type FilterIconProps = React.SVGProps<SVGSVGElement>;
const FilterIcon = (props: FilterIconProps) => (
  <svg
    width={25}
    height={25}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_245_4516)">
      <path
        d="M9.48067 8.66659H16V9.33325H8.90933L9.48067 8.66659ZM11.1953 6.66659L10.624 7.33325H16.0007V6.66659H11.196H11.1953ZM11.3333 4.45659L7.33333 9.12325V14.6666L4 12.1666V9.12325L0 4.45659V2.99992C0 2.08125 0.748 1.33325 1.66667 1.33325H9.66667C10.5853 1.33325 11.3333 2.08125 11.3333 2.99992V4.45659ZM10.6667 2.99992C10.6667 2.44859 10.218 1.99992 9.66667 1.99992H1.66667C1.11533 1.99992 0.666667 2.44859 0.666667 2.99992V4.20992L4.66667 8.87659V11.8333L6.66667 13.3333V8.87659L10.6667 4.20992V2.99992ZM8.66667 13.3333H16V12.6666H8.66667V13.3333ZM8.66667 11.3333H16V10.6666H8.66667V11.3333Z"
        fill="currentColor"
      />
    </g>
    <defs>
      <clipPath id="clip0_245_4516">
        <rect width={16} height={16} fill="white" />
      </clipPath>
    </defs>
  </svg>
);
export default FilterIcon;