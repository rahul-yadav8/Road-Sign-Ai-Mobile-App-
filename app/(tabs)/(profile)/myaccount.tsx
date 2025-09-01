import InputBox from "@/components/CustomInputFields/InputBox";
import CustomButton from "@/components/UI/CustomButton";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { Camera } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Image, Pressable, Text, TouchableOpacity, View } from "react-native";

const MyAccount = () => {
  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        const uri = result?.assets[0]?.uri;
        setImage(uri);
        // uploadImageHandler(uri);
      }
    } catch (error) {
      console.error("Error picking image:", error);
    }
  };

  // const handleUpdate = async () => {
  //   setIsLoading(true);

  //   const data = new FormData();
  //   data.append("first_name", formData.firstName);
  //   data.append("last_name", formData.lastName);
  //   // data.append("email", formData.email);
  //   if (image) {
  //     const filename = image.split("/").pop() || "photo.jpg";
  //     const match = /\.(\w+)$/.exec(filename);
  //     const type = match ? `image/${match[1]}` : `image`;
  //     data.append("profile_picture", {
  //       uri: image,
  //       name: filename,
  //       type,
  //     } as any);
  //   }

  //   userDataHandler();

  //   try {
  //     const res = await axios.post("https://vistaai-dev-api.dtskill.com/api/user/me/", data, {
  //       headers: {
  //         Authorization: `Bearer ${await AsyncStorage.getItem("jwtToken")}`,
  //         "X-Frontend-Domain": process.env.EXPO_PUBLIC_FrontEnd_URL,
  //       },
  //     });
  //     Toast.show({
  //       type: "success",
  //       text1: res?.data?.detail,
  //       visibilityTime: 1500,
  //       onHide: () => {
  //         router.push("/login");
  //       },
  //     });
  //     setFormData({ firstName: "", lastName: "", email: "" });
  //   } catch (err: any) {
  //     console.log("profile error:", err);
  //     const detail: string | undefined = err?.response?.data?.detail;
  //     console.log("profile error detail:", detail);
  //     Toast.show({
  //       type: "error",
  //       text1: detail,
  //       visibilityTime: 1500,
  //     });
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  useEffect(() => {
    const fetchUserData = async () => {
      const user = await AsyncStorage.getItem("user");
      if (user) {
        const userData = JSON.parse(user);
        setFormData({
          firstName: userData.first_name || "",
          lastName: userData.last_name || "",
          email: userData.email || "",
        });
        setImage(userData.profile_picture || null);
      } else {
        setFormData({ firstName: "", lastName: "", email: "" });
        setImage(null);
      }
    };
    fetchUserData();
  }, []);

  const router = useRouter();

  return (
    <View className="bg-[#fff] px-[18px] h-full flex-1">
      {/* header */}
      <View className="relative justify-center items-center mb-[24px]">
        <Pressable onPress={() => router.back()} className="p-[8px] rounded-[8px] absolute left-0">
          <Image source={icons.arrowLeft} className=" flex justify-start absolute left-0" tintColor="black" />
        </Pressable>
        <Text className="text-[#181D27] text-[16px] font-medium leading-[22px] ">Bio-data</Text>
      </View>

      {/* image and user details section */}
      <View className="flex-col justify-center items-center">
        <View className="relative">
          <Image
            source={image ? { uri: image } : images.UserImage}
            className="w-[82px] h-[82px] rounded-full"
          />
          <TouchableOpacity
            onPress={pickImage}
            style={{
              position: "absolute",
              top: 50,
              right: 0,
              backgroundColor: "black",
              borderRadius: 50,
              padding: 6,
            }}
          >
            <Camera color="white" size={17} />
          </TouchableOpacity>
        </View>

        <View className="my-[45px]">
          <Text className="text-[#181D27] font-bold text-center text-[18px] leading-[27px]">
            {" "}
            {`${formData.firstName} ${formData.lastName}`}{" "}
          </Text>
          <Text className="text-[#ABABAB] font-normal text-[15px] text-center leading-[22px]">
            {formData.email}
          </Text>
        </View>
      </View>

      {/* user detail fill section */}
      <View className="flex-1 justify-between">
        <View className="flex flex-col gap-[20px]">
          <InputBox
            placeholder={"What's your first name?"}
            value={formData.firstName}
            onChangeText={(text: string) => setFormData({ ...formData, firstName: text })}
            readOnly={true}
          />
          <InputBox
            placeholder={"What's your last name?"}
            value={formData.lastName}
            onChangeText={(text: string) => setFormData({ ...formData, lastName: text })}
            readOnly={true}
          />
          <InputBox
            placeholder={"Email ID"}
            value={formData.email}
            onChangeText={(text: string) => setFormData({ ...formData, email: text })}
            readOnly={true}
          />
        </View>

        <View className="mb-[90px]">
          <CustomButton title="Update Profile" isLoading={isLoading} />
        </View>
      </View>
    </View>
  );
};

export default MyAccount;
