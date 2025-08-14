import { images } from "@/constants/images";
import React from "react";
import { Image, Text, View } from "react-native";

const LogoHeader = () => {
  return (
    <View className="flex-row justify-center items-center mt-[20px]">
      <View className="flex flex-col justify-center items-center gap-[8px]">
        <Text className="text-[#E53935] font-bold text-[25px] leading-[22px]">
          RoadSign <Text className="text-[#805AF5]">AI</Text>
        </Text>
        <Text className="text-[15px] text-[#000] font-semibold leading-[15px]">Ontario</Text>
      </View>

      <View className="w-px h-full mx-[24px] bg-[#EBEBEB]" />

      <Image source={images.roadSignLogo} className="w-[98.027px] self-stretch aspect-[93/74]" />
    </View>
  );
};

export default LogoHeader;
