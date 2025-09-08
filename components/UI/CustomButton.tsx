import { CustomButtonProp } from "@/interfaces/interfaces";
import React from "react";
import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

const CustomButton = ({ title, onPress, isLoading, disabled }: CustomButtonProp) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isLoading || disabled}
      activeOpacity={0.7}
      className={`bg-[#E53935] rounded-[11px] flex-row justify-center items-center h-[55px] ${
        isLoading || disabled ? "opacity-50" : ""
      }`}
    >
      {isLoading ? (
        <ActivityIndicator size="large" color="#fff" />
      ) : (
        <Text className="text-[#fff] text-[16px] font-normal">{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
