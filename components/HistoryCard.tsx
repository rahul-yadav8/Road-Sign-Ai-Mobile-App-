import { icons } from "@/constants/icons";
import { historyProps } from "@/interfaces/interfaces";
import React from "react";
import { Image, Text, View } from "react-native";

const HistoryCard = ({ historySignTitle, historySignImg, time, location }: historyProps) => {
  return (
    <View className="flex-1 h-[138px] gap-6 flex-row px-3 py-5 flex justify-between items-center rounded-[10px] bg-[#E8EEF2]">
      <Image source={historySignImg} className="w-[72px] h-[72px]" />
      <View className="gap-6 flex-1">
        <Text className="text-primary text-[20px] font-semibold leading-[22px]">{historySignTitle}</Text>
        <View className="gap-2">
          <Text className="text-primary text-[16px] font-normal leading-[22px]">{time}</Text>
          <Text className="text-primary text-[16px] font-normal leading-[22px]">{location}</Text>
        </View>
      </View>
      <Image source={icons.arrowRight} />
    </View>
  );
};

export default HistoryCard;
