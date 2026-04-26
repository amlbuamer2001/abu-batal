import * as React from "react";
type LogoutIconProps = React.SVGProps<SVGSVGElement>;
const LogoutIcon: React.FC<LogoutIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.3257 14.1586L17.4899 9.99433L13.3257 5.83008"
      stroke="#E92727"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.4898 9.99414H7.49561"
      stroke="#E92727"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.49564 17.4894H4.16424C3.72247 17.4894 3.29879 17.3139 2.98641 17.0015C2.67403 16.6891 2.49854 16.2654 2.49854 15.8237V4.16375C2.49854 3.72198 2.67403 3.2983 2.98641 2.98592C3.29879 2.67354 3.72247 2.49805 4.16424 2.49805H7.49564"
      stroke="#E92727"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default LogoutIcon;
