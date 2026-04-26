import * as React from "react";
type OrderIconProps = React.SVGProps<SVGSVGElement>;
const OrderIcon: React.FC<OrderIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9.16134 18.0984C9.41456 18.2446 9.7018 18.3216 9.9942 18.3216C10.2866 18.3216 10.5738 18.2446 10.827 18.0984L16.657 14.767C16.91 14.621 17.1201 14.411 17.2663 14.1581C17.4124 13.9052 17.4896 13.6183 17.4899 13.3262V6.66337C17.4896 6.37127 17.4124 6.08438 17.2663 5.83148C17.1201 5.57859 16.91 5.36859 16.657 5.22254L10.827 1.89113C10.5738 1.74493 10.2866 1.66797 9.9942 1.66797C9.7018 1.66797 9.41456 1.74493 9.16134 1.89113L3.33139 5.22254C3.07842 5.36859 2.8683 5.57859 2.72212 5.83148C2.57594 6.08438 2.49883 6.37127 2.49854 6.66337V13.3262C2.49883 13.6183 2.57594 13.9052 2.72212 14.1581C2.8683 14.411 3.07842 14.621 3.33139 14.767L9.16134 18.0984Z"
      stroke="currentColor"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.99414 18.3227V9.99414"
      stroke="currentColor"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2.74023 5.83008L9.99437 9.99433L17.2485 5.83008"
      stroke="currentColor"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.24658 3.55664L13.7422 7.84582"
      stroke="currentColor"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default OrderIcon;
