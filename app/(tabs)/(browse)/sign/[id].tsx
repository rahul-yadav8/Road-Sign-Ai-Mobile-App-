import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, ImageBackground, Text, View } from "react-native";

const signDetail = () => {
  const { id } = useLocalSearchParams();
  return (
    <View className="px-[18px] bg-[#fff] pb-[90px] h-full">
      <View className="flex-row gap-4">
        <Image source={icons.arrowLeft} className="w-[24px] h-[24px]" />
        <Text className="text-primary text-[26px] font-semibold leading-[22px]">Identify Road Sign</Text>
      </View>

      <View className="my-[36px]">
        <ImageBackground
          source={images.stopDetail}
          resizeMode="cover"
          className="w-full justify-center items-center"
          style={{ height: 400 }}
          imageStyle={{ borderRadius: 12 }}
        />
      </View>

      <View>
        <Text className="text-[#4F5668] font-medium text-[24px] leading-[32px] pb-[16]">
          Image Indicates:{" "}
          <Text className="text-[#E53935] font-bold text-[24px] leading-[32px]">STOP SIGN</Text>
        </Text>
        <Text className="text-[#4F5668] font-normal text-[18px] leading-[24px]">
          A driver must come to a full stop at the stop line, crosswalk, or intersection whichever comes first
          and yield the right-of-way to any vehicle or pedestrian before proceeding.
        </Text>
      </View>
    </View>
  );
};

export default signDetail;
