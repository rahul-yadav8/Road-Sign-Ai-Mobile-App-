import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

const AboutScreen = () => {
  const router = useRouter();
  return (
    <View className="bg-[#fff] px-[18px] h-full flex-1">
      <View className="flex-row justify-start items-center gap-4 ">
        <Pressable onPress={() => router.back()} className="justify-center items-center">
          <Image source={icons.arrowLeft} className="w-[24px] h-[24px]" />
        </Pressable>
        <Text className="text-primary text-[26px] font-semibold leading-[22px]">About</Text>
      </View>
      <View className="mt-6 px-2">
        <Image
          source={images.about}
          style={{ width: 350, height: 350, resizeMode: "contain" }}
          resizeMode="cover"
        />
        <Text className="text-[16px] leading-[22px] text-[#181D27] font-medium">
          Road Sign AI is your smart companion for learning and understanding road signs. Simply scan any road
          sign with your camera or upload from your gallery, and our AI will instantly recognize it and
          provide a clear explanation. You can also browse through an extensive collection of signs, view your
          history, and save recognized signs for future reference. Designed for learners, drivers, and anyone
          preparing for driving tests, Road Sign AI makes learning road safety simple, fast, and interactive.
        </Text>
      </View>
    </View>
  );
};

export default AboutScreen;
