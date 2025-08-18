import LogoutModal from "@/components/Modals/LogoutModal";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

const profile = () => {
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      const res = await axios.post(
        "https://vistaai-dev-api.dtskill.com/api/auth/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${await AsyncStorage.getItem("jwtToken")}`,
            "X-Frontend-Domain": process.env.EXPO_PUBLIC_FrontEnd_URL,
          },
        }
      );
      Toast.show({
        type: "success",
        text1: res?.data?.detail,
        visibilityTime: 1500,
        onHide: () => {
          router.push("/login");
        },
      });
      setShowLogoutModal(false);
    } catch (err: any) {
      console.log("Logout error:", err);
      const detail: string | undefined = err?.response?.data?.detail;
      console.log("Logout error detail:", detail);
      Toast.show({
        type: "error",
        text1: detail,
        visibilityTime: 1500,
      });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <View className="bg-[#fff] h-full px-[18px] pb-[90px] gap-[20px]">
      <Text className="text-[#181D27] text-[23px] font-bold leading-[22px]">profile</Text>
      <View className="bg-[#E53935] rounded-[12px] flex flex-row items-center p-[24px] gap-[13px] shadow-black shadow-md">
        <Image source={images.UserImage} className="w-[60px] h-[60px] rounded-full" />
        <View>
          <Text className="text-[#fff] text-[16px] font-bold leading-[22px]">John Die</Text>
          <Text className="text-[#D7D7D7] text-[12px] font-normal leading-[22px]">@doejohn</Text>
        </View>
      </View>
      <View className="shadow-black shadow-md bg-white rounded-lg px-[18px] py-[28px] gap-[28px]">
        {/* account section */}
        <TouchableOpacity
          className=" flex-row items-center gap-[16px] justify-between"
          onPress={() => router.push("/myaccount")}
        >
          <ImageBackground className="w-[45px] h-[45px] flex justify-center items-center rounded-full bg-[#f5f2f2]">
            <Image source={icons.person} className="w-[13px] h-[17px]" />
          </ImageBackground>
          <View className="flex-1">
            <Text className="text-[#181D27] font-medium leading-[22px] text-[15px]">My Account</Text>
            <Text className="text-[#ABABAB] font-medium leading-[22px] text-[12px]">
              make changes to your Account
            </Text>
          </View>
          <TouchableOpacity>
            <Image source={icons.chevronRight} className="w-[24px] h-[24px]" tintColor="#ABABAB" />
          </TouchableOpacity>
        </TouchableOpacity>
        {/* logout section */}
        <TouchableOpacity
          className="flex-row items-center gap-[16px] justify-between"
          onPress={() => setShowLogoutModal(true)}
        >
          <ImageBackground className="w-[45px] h-[45px] flex justify-center items-center rounded-full bg-[#f5f2f2]">
            <Image source={icons.logout} className="w-[13px] h-[17px]" />
          </ImageBackground>
          <View className="flex-1">
            <Text className="text-[#181D27] font-medium leading-[22px] text-[15px]">Log out</Text>
            <Text className="text-[#ABABAB] font-medium leading-[22px] text-[12px]">
              Further secure your account for safety
            </Text>
          </View>
          <TouchableOpacity>
            <Image source={icons.chevronRight} className="w-[24px] h-[24px]" tintColor="#ABABAB" />
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
      <View>
        <Text className="text-[#181D27] font-medium leading-[22px] text-[16px] pb-[8px]">More</Text>
        <View className="shadow-black shadow-md bg-white rounded-lg  px-[18px] py-[28px] gap-[28px]">
          {/* help and support section */}
          <View className=" flex-row items-center gap-[16px] justify-between">
            <ImageBackground className="w-[45px] h-[45px] flex justify-center items-center rounded-full bg-[#f5f2f2]">
              <Image source={icons.notification} className="w-[22px] h-[22px]" />
            </ImageBackground>
            <Text className="text-[#181D27] font-medium leading-[22px] text-[15px] flex-1">
              Help & Support
            </Text>
            <TouchableOpacity>
              <Image source={icons.chevronRight} className="w-[24px] h-[24px]" tintColor="#ABABAB" />
            </TouchableOpacity>
          </View>
          {/* about app section */}
          <View className=" flex-row items-center gap-[16px] justify-between">
            <ImageBackground className="w-[45px] h-[45px] flex justify-center items-center rounded-full bg-[#f5f2f2]">
              <Image source={icons.heart} className="w-[22px] h-[22px]" />
            </ImageBackground>
            <Text className="text-[#181D27] font-medium leading-[22px] text-[15px] flex-1">About App</Text>
            <TouchableOpacity>
              <Image source={icons.chevronRight} className="w-[24px] h-[24px]" tintColor="#ABABAB" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <LogoutModal
        visible={showLogoutModal}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        isLoading={isLoading}
      />
    </View>
  );
};

export default profile;
