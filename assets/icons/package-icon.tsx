import * as React from "react";
type PackageIconProps = React.SVGProps<SVGSVGElement>;
const PackageIcon: React.FC<PackageIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_1926_1502)">
      <path
        d="M9.16134 18.0974C9.41456 18.2436 9.7018 18.3206 9.9942 18.3206C10.2866 18.3206 10.5738 18.2436 10.827 18.0974L16.657 14.766C16.91 14.62 17.1201 14.41 17.2663 14.1571C17.4124 13.9042 17.4896 13.6173 17.4899 13.3252V6.66239C17.4896 6.37029 17.4124 6.0834 17.2663 5.83051C17.1201 5.57762 16.91 5.36761 16.657 5.22156L10.827 1.89015C10.5738 1.74396 10.2866 1.66699 9.9942 1.66699C9.7018 1.66699 9.41456 1.74396 9.16134 1.89015L3.33139 5.22156C3.07842 5.36761 2.8683 5.57762 2.72212 5.83051C2.57594 6.0834 2.49883 6.37029 2.49854 6.66239V13.3252C2.49883 13.6173 2.57594 13.9042 2.72212 14.1571C2.8683 14.41 3.07842 14.62 3.33139 14.766L9.16134 18.0974Z"
        stroke="currentColor"
        strokeWidth={1.6657}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.99414 18.3227V9.99414"
        stroke="currentColor"
        strokeWidth={1.6657}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.73999 5.83008L9.99412 9.99433L17.2483 5.83008"
        stroke="currentColor"
        strokeWidth={1.6657}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.24634 3.55664L13.742 7.84582"
        stroke="currentColor"
        strokeWidth={1.6657}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_1926_1502">
        <rect width={19.9884} height={19.9884} fill="white" />
      </clipPath>
    </defs>
  </svg>
);
export default PackageIcon;
