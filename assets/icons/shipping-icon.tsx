import * as React from "react";

type ShippingIconProps = React.SVGProps<SVGSVGElement>;

const ShippingIcon: React.FC<ShippingIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M11.6667 15.0007V5.00065C11.6667 4.55862 11.4911 4.1347 11.1785 3.82214C10.8659 3.50958 10.442 3.33398 9.99999 3.33398H3.33332C2.8913 3.33398 2.46737 3.50958 2.15481 3.82214C1.84225 4.1347 1.66666 4.55862 1.66666 5.00065V14.1673C1.66666 14.3883 1.75445 14.6003 1.91073 14.7566C2.06701 14.9129 2.27898 15.0007 2.49999 15.0007H4.16666"
      stroke="#120200"
      strokeWidth={1.33295}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.5 15H7.5"
      stroke="#120200"
      strokeWidth={1.33295}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.8333 14.9993H17.5C17.721 14.9993 17.933 14.9116 18.0892 14.7553C18.2455 14.599 18.3333 14.387 18.3333 14.166V11.1243C18.333 10.9352 18.2683 10.7519 18.15 10.6043L15.25 6.97935C15.1721 6.88175 15.0732 6.80292 14.9607 6.74868C14.8482 6.69445 14.7249 6.66619 14.6 6.66602H11.6667"
      stroke="#120200"
      strokeWidth={1.33295}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.1667 16.6673C15.0871 16.6673 15.8333 15.9211 15.8333 15.0007C15.8333 14.0802 15.0871 13.334 14.1667 13.334C13.2462 13.334 12.5 14.0802 12.5 15.0007C12.5 15.9211 13.2462 16.6673 14.1667 16.6673Z"
      stroke="#120200"
      strokeWidth={1.33295}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.83332 16.6673C6.7538 16.6673 7.49999 15.9211 7.49999 15.0007C7.49999 14.0802 6.7538 13.334 5.83332 13.334C4.91285 13.334 4.16666 14.0802 4.16666 15.0007C4.16666 15.9211 4.91285 16.6673 5.83332 16.6673Z"
      stroke="#120200"
      strokeWidth={1.33295}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default ShippingIcon;
