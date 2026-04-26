import * as React from "react";
type LocationIconProps = React.SVGProps<SVGSVGElement>;
const LocationIcon: React.FC<LocationIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M16.6572 8.32882C16.6572 12.4873 12.044 16.8181 10.4949 18.1556C10.3506 18.2642 10.1749 18.3228 9.99435 18.3228C9.81379 18.3228 9.63812 18.2642 9.49381 18.1556C7.94471 16.8181 3.33154 12.4873 3.33154 8.32882C3.33154 6.56174 4.03352 4.86703 5.28303 3.61751C6.53255 2.36799 8.22727 1.66602 9.99435 1.66602C11.7614 1.66602 13.4562 2.36799 14.7057 3.61751C15.9552 4.86703 16.6572 6.56174 16.6572 8.32882Z"
      stroke="currentColor"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.99416 10.8272C11.3741 10.8272 12.4927 9.70854 12.4927 8.32863C12.4927 6.94872 11.3741 5.83008 9.99416 5.83008C8.61425 5.83008 7.49561 6.94872 7.49561 8.32863C7.49561 9.70854 8.61425 10.8272 9.99416 10.8272Z"
      stroke="currentColor"
      strokeWidth={1.24928}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default LocationIcon;
