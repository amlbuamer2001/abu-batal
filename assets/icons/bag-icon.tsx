import * as React from "react";

type BagIconProps = React.SVGProps<SVGSVGElement>;

const BagIcon: React.FC<BagIconProps> = (props) => (
  <svg
    width={173}
    height={215}
    viewBox="0 0 173 215"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g filter="url(#filter0_f_226_2984)">
      <rect x={24.187} y={178.5} width={124} height={12} fill="#120200" />
    </g>
    <rect x={25.187} y={14.5} width={124} height={79} fill="#D1D5DC" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M25.187 14.5V134.5H5.18701V61.9366L15.1886 46.5864L25.187 14.5Z"
      fill="#AAAAAA"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M148.187 14.5V134.5H168.187V61.9366L158.185 46.5864L148.187 14.5Z"
      fill="#AAAAAA"
    />
    <path
      d="M5.18701 61.5H168.187V197.5C168.187 200.261 165.948 202.5 163.187 202.5H10.187C7.42559 202.5 5.18701 200.261 5.18701 197.5V61.5Z"
      fill="#FCFCFC"
    />
    <path
      opacity={0.5}
      fillRule="evenodd"
      clipRule="evenodd"
      d="M54.187 117.048C54.187 116.348 54.5464 115.697 55.1681 115.376C56.5519 114.661 59.1956 113.5 61.7648 113.5C64.333 113.5 66.9013 114.66 68.2395 115.375C68.8425 115.697 69.187 116.335 69.187 117.019C69.187 118.629 67.3327 119.685 65.8177 119.139C64.6007 118.701 63.1697 118.346 61.727 118.346C60.2557 118.346 58.7845 118.715 57.5373 119.165C56.0251 119.711 54.187 118.655 54.187 117.048Z"
      fill="#120200"
    />
    <path
      opacity={0.5}
      fillRule="evenodd"
      clipRule="evenodd"
      d="M105.187 117.048C105.187 116.348 105.546 115.697 106.168 115.376C107.552 114.661 110.196 113.5 112.765 113.5C115.333 113.5 117.901 114.66 119.24 115.375C119.843 115.697 120.187 116.335 120.187 117.019C120.187 118.629 118.333 119.685 116.818 119.139C115.601 118.701 114.17 118.346 112.727 118.346C111.256 118.346 109.784 118.715 108.537 119.165C107.025 119.711 105.187 118.655 105.187 117.048Z"
      fill="#120200"
    />
    <ellipse
      opacity={0.5}
      cx={87.187}
      cy={137.503}
      rx={16}
      ry={7.00303}
      fill="#120200"
    />
    <circle opacity={0.149343} cx={50.187} cy={76.5} r={6} fill="#120200" />
    <circle opacity={0.149343} cx={123.187} cy={76.5} r={6} fill="#120200" />
    <path
      d="M50.187 76.1926V39C50.187 18.8416 66.5286 2.5 86.687 2.5C106.845 2.5 123.187 18.8416 123.187 39V76.1926"
      stroke="#120200"
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <filter
        id="filter0_f_226_2984"
        x={0.0000667572}
        y={154.313}
        width={172.374}
        height={60.3739}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur
          stdDeviation={12.0935}
          result="effect1_foregroundBlur_226_2984"
        />
      </filter>
    </defs>
  </svg>
);
export default BagIcon;
