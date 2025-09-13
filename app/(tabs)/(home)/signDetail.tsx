import { icons } from "@/constants/icons";
import { useUserData } from "@/context/UserDataProvider";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Image, ImageBackground, ScrollView, Text, TouchableOpacity, View } from "react-native";

const SignDetailScreen = () => {
  const { id, title, image, description, location, detected_at } = useLocalSearchParams();

  const { fetchHistoryData } = useUserData();
  React.useEffect(() => {
    fetchHistoryData();
  }, []);

  const router = useRouter();
  return (
    <View className="px-[18px] flex-1 bg-[#fff]">
      <View className="flex-row gap-4">
        <TouchableOpacity onPress={() => router.push("/home")} className=" justify-center items-center">
          <Image source={icons.arrowLeft} className="w-[24px] h-[24px]" />
        </TouchableOpacity>
        <Text className="text-primary text-[26px] font-semibold leading-[22px]">Sign Board Detail</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 90 }}
      >
        <View className="mt-[32px] mb-[16px]">
          <ImageBackground
            source={{ uri: Array.isArray(image) ? image[0] : image }}
            resizeMode="cover"
            className="w-full justify-center items-center"
            style={{ height: 400 }}
            imageStyle={{ borderRadius: 12 }}
          />
        </View>

        <View className="py-[20px] px-[12px] bg-[#E8EEF2] rounded-[10px]">
          <Text className="text-[#364B5D] text-[24px] font-bold leading-[22px] mb-[24px]">
            {title || "missing"}
          </Text>
          <Text className="text-[#364B5D] text-[16px] font-normal leading-[22px]">
            Detected : {dayjs(detected_at).format("D/M/YYYY, h:mm A") || "unknown data"}
          </Text>
          <Text className="text-[#364B5D] text-[16px] font-normal leading-[22px]">
            Location: {location || "unknown data"}
          </Text>

          {/* horizontal line */}
          <View className="w-full h-[1px] bg-[#BECDDA] flex-row my-[16px]" />

          <Text className="text-[#364B5D] text-[16px] font-semibold leading-[22px] mb-[8px]">Feedback</Text>
          <Text className="text-[#364B5D] text-[16px] font-normal leading-[22px]">{description}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignDetailScreen;
