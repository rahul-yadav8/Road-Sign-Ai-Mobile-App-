import { phoneInputProp } from "@/interfaces/interfaces";
import React from "react";
import { Text, TextInput, View } from "react-native";

const PhoneInput = ({ countryCode, value, onChangeText }: phoneInputProp) => {
  return (
    <View className="flex-row items-center bg-white rounded-[10px] px-4 py-3 w-full border border-[#E2E2E2]">
      {/* Country Code */}
      <Text className="text-[#555] text-[16px] mr-2">{countryCode}</Text>

      {/* Divider */}
      <View className="w-[1px] h-5 bg-gray-300 mr-2" />

      {/* Phone Number Input */}
      <TextInput
        className="flex-1 text-[16px] text-[#555]"
        placeholder="Phone number"
        keyboardType="phone-pad"
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#555"
      />
    </View>
  );
};

export default PhoneInput;
