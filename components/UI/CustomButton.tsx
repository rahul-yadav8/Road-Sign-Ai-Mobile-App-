import { CustomButtonProp } from "@/interfaces/interfaces";
import React from "react";
import { Text, TouchableOpacity } from "react-native";

const CustomButton = ({ title, onPress }: CustomButtonProp) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-[#E53935] rounded-[11px] flex-row justify-center items-center h-[55px]"
    >
      <Text className="text-[#fff] text-[16px] font-normal">{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;
