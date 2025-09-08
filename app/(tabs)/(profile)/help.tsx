import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

const helpScreen = () => {
  const router = useRouter();

  return (
    <View className="bg-[#fff] px-[18px] h-full flex-1">
      <View className="flex-row justify-start items-center gap-4 ">
        <Pressable onPress={() => router.back()} className="justify-center items-center">
          <Image source={icons.arrowLeft} className="w-[24px] h-[24px]" />
        </Pressable>
        <Text className="text-primary text-[26px] font-semibold leading-[22px]">Help&Faq</Text>
      </View>
      <View className="flex-1 justify-center items-center pb-[90px]">
        <Image
          source={images.underConstruction}
          style={{ width: 300, height: 300, resizeMode: "contain" }}
          resizeMode="cover"
        />
      </View>
    </View>
  );
};

export default helpScreen;
