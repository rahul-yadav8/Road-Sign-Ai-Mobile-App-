import { icons } from "@/constants/icons";
import { inputBoxProp } from "@/interfaces/interfaces";
import React, { useState } from "react";
import { Image, Pressable, Text, TextInput, View } from "react-native";

const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  isPasswordShow = false,
  keyboardType,
}: inputBoxProp) => {
  const [showPassword, setShowPassword] = useState(isPasswordShow);

  return (
    <View>
      {label && <Text className="text-[#6C7278] text-[14px] mb-[8px] font-medium">{label}</Text>}
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        className="h-[52px] px-[16px] relative font-medium rounded-[8px] bg-[#fff] text-[14px] text-[#1A1C1E] border border-[#E2E2E2] focus:border-[#E53935]"
        placeholderTextColor="#999"
        secureTextEntry={isPasswordShow ? !showPassword : false}
        keyboardType={keyboardType}
      />
      {isPasswordShow && (
        <Pressable
          className="absolute top-[45px] right-[16px]"
          onPress={() => setShowPassword(!showPassword)}
        >
          <Image
            source={showPassword ? icons.eyeOpen : icons.eyeClose}
            className="w-[18.3px] h-[18.3px]"
            resizeMode="contain"
            tintColor={"#ACB5BB"}
          />
        </Pressable>
      )}
    </View>
  );
};

export default InputField;
