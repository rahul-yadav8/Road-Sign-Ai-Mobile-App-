import { RecentActivity } from "@/interfaces/interfaces";
import React from "react";
import { Image, ImageBackground, Text, View } from "react-native";

const RecentActivityCard = ({
  recentActivityImg,
  recentActivityTitle,
  recentActivityCount,
}: RecentActivity) => {
  return (
    <View className="w-[48%] flex-1 h-[74px] flex-row p-3 items-center gap-4 rounded-[10px] bg-[#E8EEF2]">
      <ImageBackground className="bg-[#364B5D] rounded-[6px] w-[32px] h-[32px] p-1 flex justify-center items-center">
        <Image source={recentActivityImg} className="w-[24px] h-[24px]" tintColor="#fff" />
      </ImageBackground>

      <View className="flex-1">
        <Text className="text-primary text-base" numberOfLines={1} ellipsizeMode="tail">
          {recentActivityTitle}
        </Text>
        <Text className="text-primary text-2xl font-semibold">{recentActivityCount}</Text>
      </View>
    </View>
  );
};

export default RecentActivityCard;
