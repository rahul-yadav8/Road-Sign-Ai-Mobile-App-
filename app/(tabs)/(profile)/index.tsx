import Heart from "@/assets/icons/heart.svg";
import Notification from "@/assets/icons/notification.svg";
import LogoutModal from "@/components/Modals/LogoutModal";
import { images } from "@/constants/images";
import { useUserData } from "@/context/UserDataProvider";
import _httpAuth from "@/utils/_httpAuth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { ChevronRight, LogOut, User } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

const ProfileScreen = () => {
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [image, setImage] = useState<string | null>(null);
  const { userDetails } = useUserData();

  useEffect(() => {
    const fetchUserData = async () => {
      if (userDetails) {
        setFormData({
          firstName: userDetails?.first_name || "",
          lastName: userDetails?.last_name || "",
          email: userDetails?.email || "",
        });
        setImage(userDetails?.profile_picture || null);
      } else {
        setFormData({ firstName: "", lastName: "", email: "" });
        setImage(null);
      }
    };
    fetchUserData();
  }, [userDetails]);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      const token = await AsyncStorage.getItem("jwtToken");

      if (!token) {
        Toast.show({
          type: "error",
          text1: "No token found. Please log in again.",
        });
        router.replace("/login");
        return;
      }

      const res = await _httpAuth.post("api/auth/logout");
      Toast.show({
        type: "success",
        text1: res?.data?.detail,
        visibilityTime: 1500,
        onHide: () => {
          router.replace("/login");
        },
      });
    } catch (err: any) {
      console.log("⚠️ Logout Error:", err);

      if (err.response) {
        // Backend returned an error (4xx/5xx)
        const errorData = err.response.data;
        console.log("Backend logout error data:", errorData);

        const message =
          errorData?.detail || errorData?.error || `Logout failed (Error ${err.response.status})`;

        Toast.show({
          type: "error",
          text1: message,
          visibilityTime: 1500,
        });
      } else if (err.request) {
        // Request sent but no response
        console.log("No response from server during logout:", err.request);

        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        // Client-side / Axios setup error
        console.log("Logout setup error:", err.message);

        Toast.show({
          type: "error",
          text1: err.message || "Logout failed",
          visibilityTime: 1500,
        });
      }
    } finally {
      setShowLogoutModal(false);
      setIsLoading(false);
      // router.replace("/login");
    }
  };

  return (
    <View className="bg-[#fff] h-full px-[18px] pb-[90px] gap-[20px]">
      <Text className="text-[#181D27] text-[23px] font-bold ">profile</Text>
      <View className="bg-[#E53935] rounded-[12px] flex flex-row items-center p-[24px] gap-[13px] shadow-black shadow-md">
        <Image
          source={image ? { uri: image } : images.UserImage}
          className="w-[60px] h-[60px] rounded-full"
        />
        {!userDetails && <Text className="text-[#fff] text-[16px] font-bold">No Detail Available...</Text>}
        <View className="flex-1 ">
          <Text className="text-[#fff] text-[16px] font-bold ">
            {" "}
            {`${formData.firstName} ${formData.lastName}`}{" "}
          </Text>
          <Text className="text-[#D7D7D7] text-[12px] font-normal "> {formData.email}</Text>
        </View>
      </View>
      <View className="shadow-black shadow-md bg-white rounded-lg px-[18px] py-[28px] gap-[28px]">
        {/* account section */}
        <TouchableOpacity
          className=" flex-row items-center gap-[16px] justify-between"
          onPress={() => router.push("/myaccount")}
        >
          <ImageBackground className="w-[45px] h-[45px] flex justify-center items-center rounded-full bg-[#f5f2f2]">
            <User size={17} />
          </ImageBackground>
          <View className="flex-1">
            <Text className="text-[#181D27] font-medium  text-[15px]">My Account</Text>
            <Text className="text-[#ABABAB] font-medium  text-[12px]">make changes to your Account</Text>
          </View>
          <ChevronRight size={24} color="#ABABAB" />
        </TouchableOpacity>
        {/* logout section */}
        <TouchableOpacity
          className="flex-row items-center gap-[16px] justify-between"
          onPress={() => setShowLogoutModal(true)}
        >
          <ImageBackground className="w-[45px] h-[45px] flex justify-center items-center rounded-full bg-[#f5f2f2]">
            <LogOut size={17} />
          </ImageBackground>
          <View className="flex-1">
            <Text className="text-[#181D27] font-medium  text-[15px]">Log out</Text>
            <Text className="text-[#ABABAB] font-medium  text-[12px]">
              Further secure your account for safety
            </Text>
          </View>
          <ChevronRight size={24} color="#ABABAB" />
        </TouchableOpacity>
      </View>
      <View>
        <Text className="text-[#181D27] font-medium  text-[16px] pb-[8px]">More</Text>
        <View className="shadow-black shadow-md bg-white rounded-lg  px-[18px] py-[28px] gap-[28px]">
          {/* help and support section */}
          <TouchableOpacity
            className=" flex-row items-center gap-[16px] justify-between"
            onPress={() => router.push("/help")}
          >
            <ImageBackground className="w-[45px] h-[45px] flex justify-center items-center rounded-full bg-[#f5f2f2]">
              {/* <Image source={icons.notification} className="w-[22px] h-[22px]" /> */}
              <Notification width={22} height={22} />
            </ImageBackground>
            <Text className="text-[#181D27] font-medium  text-[15px] flex-1">Help & Support</Text>
            <ChevronRight size={24} color="#ABABAB" />
          </TouchableOpacity>
          {/* about app section */}
          <TouchableOpacity
            className=" flex-row items-center gap-[16px] justify-between"
            onPress={() => router.push("/about")}
          >
            <ImageBackground className="w-[45px] h-[45px] flex justify-center items-center rounded-full bg-[#f5f2f2]">
              {/* <Image source={icons.heart} className="w-[22px] h-[22px]" /> */}
              <Heart width={22} height={22} />
            </ImageBackground>
            <Text className="text-[#181D27] font-medium text-[15px] flex-1">About App</Text>

            <ChevronRight size={24} color="#ABABAB" />
          </TouchableOpacity>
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

export default ProfileScreen;
