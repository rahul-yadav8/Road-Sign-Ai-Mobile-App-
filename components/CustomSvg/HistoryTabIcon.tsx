import * as React from "react";
import Svg, { Circle, Path } from "react-native-svg";

interface IconProps {
  width?: number;
  height?: number;
  stroke?: string;
}

const HistoryTabIcon: React.FC<IconProps> = ({ width = 32, height = 32, stroke = "#E53935" }) => (
  <Svg width={width} height={height} viewBox="0 0 32 32" fill="none">
    <Circle cx="16" cy="16" r="12" stroke={stroke} strokeWidth={2.5} />
    <Path d="M16 8V16L20 20" stroke={stroke} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export default HistoryTabIcon;
