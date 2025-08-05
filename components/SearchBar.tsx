import { icons } from "@/constants/icons";
import { SearchBarProp } from "@/interfaces/interfaces";
import React from "react";
import { Image, TextInput, View } from "react-native";

const SearchBar = ({ placeholder, value, onChangeText }: SearchBarProp) => {
  return (
    <View
      className="flex-row items-center bg-[#E8EEF2] rounded-[8px] h-[56px] px-[12px] my-[0]"
      style={{ margin: 0 }}
    >
      <Image source={icons.search} className="w-[31px] h-[31px]" tintColor="#364B5D" />
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#7191AD"
        className="flex-1 ml-4"
      />
    </View>
  );
};

export default SearchBar;
