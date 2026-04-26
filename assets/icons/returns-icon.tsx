import * as React from "react";
type ReturnsIconProps = React.SVGProps<SVGSVGElement>;
const ReturnsIcon: React.FC<ReturnsIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M2.49854 9.99371C2.49854 11.4762 2.93815 12.9254 3.76178 14.1581C4.58542 15.3907 5.75608 16.3515 7.12573 16.9188C8.49538 17.4861 10.0025 17.6346 11.4565 17.3453C12.9105 17.0561 14.2461 16.3422 15.2944 15.2939C16.3427 14.2457 17.0566 12.9101 17.3458 11.456C17.6351 10.002 17.4866 8.4949 16.9193 7.12524C16.352 5.75559 15.3912 4.58493 14.1586 3.76129C12.9259 2.93766 11.4767 2.49805 9.9942 2.49805C7.8987 2.50593 5.88738 3.32359 4.38078 4.78006L2.49854 6.6623"
      stroke="currentColor"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2.49854 2.49805V6.6623H6.66279"
      stroke="currentColor"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default ReturnsIcon;
