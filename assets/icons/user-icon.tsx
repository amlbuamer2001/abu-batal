import * as React from "react";
type UserIconProps = React.SVGProps<SVGSVGElement>;
const UserIcon: React.FC<UserIconProps> = (props) => (
<svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 12C15.309 12 18 9.309 18 6C18 2.691 15.309 0 12 0C8.691 0 6 2.691 6 6C6 9.309 8.691 12 12 12ZM12 1C14.757 1 17 3.243 17 6C17 8.757 14.757 11 12 11C9.243 11 7 8.757 7 6C7 3.243 9.243 1 12 1ZM21 19V24H20V19C20 16.794 18.206 15 16 15H8C5.794 15 4 16.794 4 19V24H3V19C3 16.243 5.243 14 8 14H16C18.757 14 21 16.243 21 19Z"
      fill="currentColor"
    />
  </svg>
);
export default UserIcon;
