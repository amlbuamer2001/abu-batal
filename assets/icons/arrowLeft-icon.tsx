import * as React from "react";

type ArrowLeftIconProps = React.SVGProps<SVGSVGElement>;

const ArrowLeftIcon: React.FC<ArrowLeftIconProps> = (props) => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.646 18.3422L8.36503 13.0612C8.08203 12.7782 7.92603 12.4012 7.92603 12.0002C7.92603 11.5992 8.08203 11.2232 8.36503 10.9392L13.646 5.6582L14.353 6.3652L9.07202 11.6462C8.97802 11.7412 8.92602 11.8662 8.92602 12.0002C8.92602 12.1342 8.97802 12.2592 9.07202 12.3542L14.353 17.6352L13.646 18.3422Z"
      fill="#120200"
    />
  </svg>
);
export default ArrowLeftIcon;
