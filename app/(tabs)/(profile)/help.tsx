import { images } from "@/constants/images";
import React from "react";
import { Image, View } from "react-native";

const helpScreen = () => {
  return (
    <View className="bg-[#fff] px-[18px] h-full flex-1">
      <Image
        source={images.underConstruction}
        style={{ width: 300, height: 300, resizeMode: "contain" }}
        resizeMode="cover"
      />
    </View>
  );
};

export default helpScreen;
