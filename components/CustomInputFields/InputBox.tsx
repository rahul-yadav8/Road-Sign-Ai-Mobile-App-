import { inputBoxProp } from "@/interfaces/interfaces";
import React from "react";
import { TextInput, View } from "react-native";

const InputBox = ({ placeholder, value, onChangeText, readOnly, maxLength }: inputBoxProp) => {
  return (
    <View>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        className="px-[16px] py-[19px] rounded-[12px] focus:border-[#E53935] bg-[#fff] text-[16px] text-[#555] border border-[#E2E2E2]"
        placeholderTextColor="#555"
        readOnly={readOnly}
        maxLength={maxLength}
      />
    </View>
  );
};

export default InputBox;
