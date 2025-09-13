import * as React from "react";
import Svg, { Circle, Path } from "react-native-svg";

interface IconProps {
  width?: number;
  height?: number;
  stroke?: string;
}

const BrowseTabIcon: React.FC<IconProps> = ({ width = 32, height = 32, stroke = "#E53935" }) => (
  <Svg width={width} height={height} viewBox="0 0 32 32" fill="none">
    <Circle cx="14" cy="14" r="9" stroke={stroke} strokeWidth={2.5} />
    <Path d="M20 20L28 28" stroke={stroke} strokeWidth={2.5} strokeLinecap="round" />
  </Svg>
);

export default BrowseTabIcon;
