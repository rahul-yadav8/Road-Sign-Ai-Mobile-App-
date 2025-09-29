import { BrowserSignCardProps } from "@/interfaces/interfaces";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity } from "react-native";

const BrowserSignCard = ({
  browserSignTitle,
  browserSignImg,
  width,
  id,
  description,
}: BrowserSignCardProps) => {
  const router = useRouter();

  const capitalizeEachWord = (str: string) => {
    return str
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/(tabs)/(browse)/sign/[id]",
          params: {
            id: id.toString(),
            title: capitalizeEachWord(browserSignTitle || ""),
            image: browserSignImg?.replace(/\\/g, "/"),
            description: description,
          },
        })
      }
      style={{ width: width || 89 }}
      className="flex items-center justify-center px-3 py-5 h-[139px] bg-[#E8EEF2] rounded-[10px] gap-[12px]"
    >
      <Image
        source={{ uri: browserSignImg?.replace(/\\/g, "/") }}
        className="w-[71px] h-[71px]"
        // style={{ width: 65, height: 65 }}
        // resizeMode="contain"
      />

      <Text className="text-center text-[12px] h-10 text-primary font-medium" numberOfLines={2}>
        {capitalizeEachWord(browserSignTitle || "")}
      </Text>
    </TouchableOpacity>
  );
};

export default BrowserSignCard;
