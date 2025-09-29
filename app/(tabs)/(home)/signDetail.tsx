import { useUserData } from "@/context/UserDataProvider";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import React from "react";
import { ImageBackground, ScrollView, Text, TouchableOpacity, View } from "react-native";

const SignDetailScreen = () => {
  const { title, image, description, location, detected_at } = useLocalSearchParams();

  const { fetchHistoryData } = useUserData();
  React.useEffect(() => {
    fetchHistoryData();
  }, [fetchHistoryData]);

  const router = useRouter();

  const capitalizeEachWord = (str: string) => {
    return str
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <View className="px-[18px] flex-1 bg-[#fff]">
      <View className="flex-row gap-4">
        <TouchableOpacity onPress={() => router.push("/home")} className="items-center justify-center ">
          <ArrowLeft size={24} color="#364B5D" strokeWidth={1} />
        </TouchableOpacity>
        <Text className="text-primary text-[26px] font-semibold ">Sign Board Detail</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 90 }}
      >
        <View className="mt-[32px] mb-[16px]">
          <ImageBackground
            source={{ uri: Array.isArray(image) ? image[0] : image }}
            resizeMode="cover"
            className="items-center justify-center w-full"
            style={{ height: 400 }}
            imageStyle={{ borderRadius: 12 }}
          />
        </View>

        <View className="py-[20px] px-[12px] bg-[#E8EEF2] rounded-[10px]">
          <Text className="text-[#364B5D] text-[24px] font-bold  mb-6">
            {capitalizeEachWord(title as string) || "missing"}
          </Text>
          <Text className="text-[#364B5D] text-[16px] font-normal ">
            Detected : {dayjs(detected_at).format("D/M/YYYY, h:mm A") || "unknown data"}
          </Text>
          <Text className="text-[#364B5D] text-[16px] font-normal ">
            Location: {location || "unknown data"}
          </Text>

          {/* horizontal line */}
          <View className="w-full h-[1px] bg-[#BECDDA] flex-row my-[16px]" />

          <Text className="text-[#364B5D] text-[16px] font-semibold  mb-[8px]">Feedback</Text>
          <Text className="text-[#364B5D] text-[16px] font-normal">{description}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignDetailScreen;
