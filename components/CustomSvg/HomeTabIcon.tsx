import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface HomeTabIconProps {
  width?: number;
  height?: number;
  stroke?: string;
}

const HomeTabIcon: React.FC<HomeTabIconProps> = ({
  width = 32,
  height = 32,
  stroke = "#E53935", // default color
}) => (
  <Svg width={width} height={height} viewBox="0 0 32 32" fill="none">
    <Path
      d="M19.878 27.3896V16.9563C19.878 16.6104 19.7406 16.2787 19.496 16.0341C19.2514 15.7895 18.9197 15.6521 18.5738 15.6521H13.3571C13.0113 15.6521 12.6795 15.7895 12.435 16.0341C12.1904 16.2787 12.053 16.6104 12.053 16.9563V27.3896"
      stroke={stroke}
      strokeWidth={2.61}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M4.22803 13.044C4.22794 12.6646 4.31063 12.2897 4.47033 11.9455C4.63003 11.6013 4.86289 11.2961 5.15268 11.0512L14.2818 3.22752C14.7526 2.82963 15.3491 2.61133 15.9655 2.61133C16.5819 2.61133 17.1784 2.82963 17.6492 3.22752L26.7784 11.0512C27.0682 11.2961 27.301 11.6013 27.4607 11.9455C27.6204 12.2897 27.7031 12.6646 27.703 13.044V24.7815C27.703 25.4733 27.4282 26.1367 26.9391 26.6259C26.4499 27.115 25.7865 27.3898 25.0947 27.3898H6.83636C6.14459 27.3898 5.48115 27.115 4.99199 26.6259C4.50283 26.1367 4.22803 25.4733 4.22803 24.7815V13.044Z"
      stroke={stroke}
      strokeWidth={2.61}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default HomeTabIcon;
