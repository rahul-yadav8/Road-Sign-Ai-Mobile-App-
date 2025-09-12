import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import React from "react";
import { ImageBackground, ScrollView, Text, TouchableOpacity, View } from "react-native";

const SignDetail = () => {
  const { id, title, image, description } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View className="flex-1 px-[18px] bg-[#fff]">
      <View className="flex-row gap-4">
        <TouchableOpacity onPress={() => router.back()} className="justify-center items-center">
          <ArrowLeft size={24} color="#364B5D" strokeWidth={1} />
        </TouchableOpacity>
        <Text className="text-primary text-[26px] font-semibold leading-[22px]">Identify Road Sign</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 90 }}
      >
        <View className="my-[36px]">
          <ImageBackground
            source={{ uri: Array.isArray(image) ? image[0] : image }}
            resizeMode="cover"
            className="w-full justify-center items-center h-[400px] "
            imageStyle={{ borderRadius: 12 }}
          />
        </View>

        <Text className="text-[#4F5668] font-medium text-[24px]  pb-[16]">
          Image Indicates: <Text className="text-[#E53935] font-bold text-[24px] ">{title}</Text>
        </Text>

        <Text className="text-[#4F5668] font-medium text-[24px]  pb-[16]">
          Image Description: <Text className="text-[#4F5668] font-normal text-[18px] ">{description}</Text>
        </Text>
      </ScrollView>
    </View>
  );
};

export default SignDetail;
