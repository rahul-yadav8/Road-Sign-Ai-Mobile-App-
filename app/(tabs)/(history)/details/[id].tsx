import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, ImageBackground, ScrollView, Text, View } from "react-native";

const Details = () => {
  const { id } = useLocalSearchParams();
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ minHeight: "100%", paddingBottom: 90, backgroundColor: "#fff" }}
    >
      <View className="px-[18px] pb-[90px] h-full">
        <View className="flex-row gap-4">
          <Image source={icons.arrowLeft} className="w-[24px] h-[24px]" />
          <Text className="text-primary text-[26px] font-semibold leading-[22px]">History</Text>
        </View>

        <View className="mt-[32px] mb-[16px]">
          <ImageBackground
            source={images.stopDetail}
            resizeMode="cover"
            className="w-full justify-center items-center"
            style={{ height: 400 }}
            imageStyle={{ borderRadius: 12 }}
          />
        </View>

        <View className="py-[20px] px-[12px] bg-[#E8EEF2] rounded-[10px]">
          <Text className="text-[#364B5D] text-[24px] font-bold leading-[22px] mb-[24px]">Stop Sign</Text>
          <Text className="text-[#364B5D] text-[16px] font-normal leading-[22px]">
            Detected : Today, 9:24 AM
          </Text>
          <Text className="text-[#364B5D] text-[16px] font-normal leading-[22px]">Location: Toronto, ON</Text>

          {/* horizontal line */}
          <View className="w-full h-[1px] bg-[#BECDDA] flex-row my-[16px]" />

          <Text className="text-[#364B5D] text-[16px] font-semibold leading-[22px] mb-[8px]">Feedback</Text>
          <Text className="text-[#364B5D] text-[16px] font-normal leading-[22px]">
            A driver must come to a full stop at the stop line, crosswalk, or intersection whichever comes
            first and yield the right-of-way to any vehicle or pedestrian before proceeding.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default Details;
