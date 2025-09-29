import LogoHeader from "@/components/UI/LogoHeader";
import { images } from "@/constants/images";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, View } from "react-native";

const SplashScreen = () => {
  const router = useRouter();

  useEffect(() => {
    const getData = async () => {
      const isLogin = await AsyncStorage.getItem("isLoggedIn");
      if (isLogin === "true") {
        router.push("/home");
      } else {
        router.push("/login");
      }
    };
    setTimeout(() => {
      getData();
    }, 3000);
  }, [router]);

  return (
    <View className="flex-1 bg-[#fff] px-[18px] justify-center items-center gap-4">
      {/* Top section */}
      <LogoHeader />
      {/* Middle section */}
      <Image source={images.splashImg} className="w-full h-[50%]" resizeMode="contain" />

      {/* Bottom section */}
      <ActivityIndicator size="large" color="red" style={{ marginBottom: 40 }} />
    </View>
  );
};

export default SplashScreen;
