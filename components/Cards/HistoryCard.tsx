import { historyProps } from "@/interfaces/interfaces";
import dayjs from "dayjs";
import { useRouter } from "expo-router";
import { ArrowRight } from "lucide-react-native";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const HistoryCard = ({ name, id, image_url, description, detected_at, location }: historyProps) => {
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
          pathname: "/(tabs)/(history)/details/[id]",
          params: {
            id: id.toString(),
            title: name,
            image: image_url?.replace(/\\/g, "/"),
            description: description,
            location: location,
            detected_at: detected_at,
          },
        })
      }
      className="h-[130px] gap-6 flex-row px-3 py-5 flex justify-between items-center rounded-[10px] bg-[#E8EEF2]"
    >
      <Image source={{ uri: image_url?.replace(/\\/g, "/") }} className="w-[72px] h-[72px] rounded-lg" />
      <View className="gap-4 flex-1">
        <Text className="text-primary text-[18px] font-semibold " numberOfLines={1}>
          {capitalizeEachWord(name || "")}
        </Text>
        <View className="gap-2">
          <Text className="text-primary text-[14px] font-normal" numberOfLines={1}>
            Detected: {dayjs(detected_at).format("D/M/YYYY, h:mm A")}
          </Text>
          <Text className="text-primary text-[14px] font-normal" numberOfLines={1}>
            Location: {location}
          </Text>
        </View>
      </View>
      <ArrowRight size={24} color="#364B5D" strokeWidth={1} />
    </TouchableOpacity>
  );
};

export default HistoryCard;
