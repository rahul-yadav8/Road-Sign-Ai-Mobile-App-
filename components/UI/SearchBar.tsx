import SearchTabIcon from "@/assets/icons/searchTabIcon.svg";
import { SearchBarProp } from "@/interfaces/interfaces";
import React from "react";
import { TextInput, View } from "react-native";

const SearchBar = ({ placeholder, value, onChangeText }: SearchBarProp) => {
  return (
    <View
      className="flex-row items-center bg-[#E8EEF2] rounded-[8px] h-[56px] px-[12px] my-[0]"
      style={{ margin: 0 }}
    >
      <SearchTabIcon width={31} height={31} />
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
