import * as React from "react";

type CartIconProps = React.SVGProps<SVGSVGElement>;

const CartIcon: React.FC<CartIconProps> = (props) => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_1225_4155)">
      <path
        d="M23.918 4H4.49L4.234 2.157C4.064 0.928 3 0 1.758 0H0V1H1.759C2.504 1 3.142 1.556 3.244 2.294L5.265 16.843C5.435 18.072 6.499 19 7.741 19H20V18H7.741C6.996 18 6.358 17.444 6.256 16.706L6.019 15H21.718L23.918 4ZM5.88 14L4.63 5H22.698L20.898 14H5.88ZM7 20C5.897 20 5 20.897 5 22C5 23.103 5.897 24 7 24C8.103 24 9 23.103 9 22C9 20.897 8.103 20 7 20ZM7 23C6.448 23 6 22.551 6 22C6 21.449 6.448 21 7 21C7.552 21 8 21.449 8 22C8 22.551 7.552 23 7 23ZM17 20C15.897 20 15 20.897 15 22C15 23.103 15.897 24 17 24C18.103 24 19 23.103 19 22C19 20.897 18.103 20 17 20ZM17 23C16.448 23 16 22.551 16 22C16 21.449 16.448 21 17 21C17.552 21 18 21.449 18 22C18 22.551 17.552 23 17 23Z"
        fill="#120200"
      />
    </g>
    <defs>
      <clipPath id="clip0_1225_4155">
        <rect width={24} height={24} fill="white" />
      </clipPath>
    </defs>
  </svg>
);
export default CartIcon;
