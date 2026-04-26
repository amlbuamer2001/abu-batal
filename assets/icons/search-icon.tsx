import * as React from "react";

type SearchIconProps = React.SVGProps<SVGSVGElement>;

const SearchIcon: React.FC<SearchIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M17.4898 17.4898L13.8752 13.8752"
      stroke="#777777"
      strokeWidth={1.6657}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.16134 15.8242C12.8411 15.8242 15.8242 12.8411 15.8242 9.16134C15.8242 5.48158 12.8411 2.49854 9.16134 2.49854C5.48158 2.49854 2.49854 5.48158 2.49854 9.16134C2.49854 12.8411 5.48158 15.8242 9.16134 15.8242Z"
      stroke="#777777"
      strokeWidth={1.6657}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default SearchIcon;
