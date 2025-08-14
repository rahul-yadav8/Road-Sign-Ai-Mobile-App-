import LogoHeader from "@/components/UI/LogoHeader";
import { images } from "@/constants/images";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, View } from "react-native";

const SplashScreen = () => {
  const router = useRouter();

  const getData = async () => {
    const isLogin = await AsyncStorage.getItem("isLoggedIn");
    console.log(isLogin);
    if (isLogin == "true") {
      router.push("/home");
    } else {
      router.push("/login");
    }
  };

  useEffect(() => {
    setTimeout(() => {
      getData();
    }, 3000);
  }, []);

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
