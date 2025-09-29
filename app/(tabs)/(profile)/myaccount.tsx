import InputBox from "@/components/CustomInputFields/InputBox";
import CustomButton from "@/components/UI/CustomButton";
import { images } from "@/constants/images";
import { useUserData } from "@/context/UserDataProvider";
import _httpAuth from "@/utils/_httpAuth";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { ArrowLeft, Camera } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

const MyAccount = () => {
  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [changes, setChanges] = useState(false);

  const { userDetails, getuserDetails, responseData } = useUserData();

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
      }
    } catch (error) {
      console.error("Error picking image:", error);
    }
  };

  const handleUpdate = async () => {
    setIsLoading(true);

    const data = new FormData();
    data.append("first_name", formData.firstName);
    data.append("last_name", formData.lastName);

    if (image) {
      const filename = image.split("/").pop() || "photo.jpg";
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : `image`;

      data.append("profile_picture", {
        uri: image,
        name: filename,
        type,
      } as any);
    }

    try {
      await _httpAuth.patch("/api/user/me/", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      Toast.show({
        type: "success",
        text1: "Profile updated successfully",
        visibilityTime: 1500,
      });
      getuserDetails();
      setChanges(false);
    } catch (err: any) {
      console.log(" Update Profile Error:", err);

      if (err.response) {
        // Backend returned an error (4xx/5xx)
        const errorData = err.response.data;
        console.log(" Backend error data:", errorData);

        const message =
          errorData?.detail || errorData?.error || `Failed to update profile (Error ${err.response.status})`;

        Toast.show({
          type: "error",
          text1: message,
          visibilityTime: 1500,
        });
      } else if (err.request) {
        // Request sent but no response
        console.log(" No response received:", err.request);

        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        // Client-side / Axios setup error
        console.log(" Request setup error:", err.message);

        Toast.show({
          type: "error",
          text1: err.message || "Failed to update profile",
          visibilityTime: 1500,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const HandleChanges = () => {
    if (
      formData.firstName !== responseData?.first_name ||
      formData.lastName !== responseData?.last_name ||
      image
    ) {
      setChanges(true);
      handleUpdate();
    }
  };

  // track if there are changes
  useEffect(() => {
    if (!userDetails) {
      setChanges(false);
      return;
    }

    const hasChanges =
      formData.firstName !== userDetails.first_name ||
      formData.lastName !== userDetails.last_name ||
      image !== userDetails.profile_picture;

    setChanges(hasChanges);
  }, [formData, image, userDetails]);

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

  const router = useRouter();

  return (
    <View className="bg-[#fff] px-[18px] h-full flex-1">
      {/* header */}
      <View className="relative justify-center items-center mb-[24px]">
        <Pressable onPress={() => router.back()} className="p-[8px] rounded-[8px] absolute left-0">
          <ArrowLeft size={24} color="#364B5D" strokeWidth={1} />
        </Pressable>
        <Text className="text-[#181D27] text-[16px] font-medium leading-[22px] ">Bio-data</Text>
      </View>

      {/* image and user details section */}
      <View className="flex-col items-center justify-center">
        <View className="relative">
          <Image
            source={image ? { uri: image } : images.UserImage}
            className="w-[82px] h-[82px] rounded-full border border-[#E2E2E2]"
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
            {`${userDetails?.first_name} ${userDetails?.last_name}`}{" "}
          </Text>
          <Text className="text-[#ABABAB] font-normal text-[15px] text-center leading-[22px]">
            {userDetails?.email}
          </Text>
        </View>
      </View>

      {/* user detail fill section */}
      <View className="justify-between flex-1">
        <View className="flex flex-col gap-[20px]">
          <InputBox
            placeholder={"What's your first name?"}
            value={formData.firstName}
            onChangeText={(text: string) => setFormData({ ...formData, firstName: text })}
            maxLength={30}
          />
          <InputBox
            placeholder={"What's your last name?"}
            value={formData.lastName}
            onChangeText={(text: string) => setFormData({ ...formData, lastName: text })}
            maxLength={30}
          />
          <InputBox
            placeholder={"Email ID"}
            value={formData.email}
            onChangeText={(text: string) => setFormData({ ...formData, email: text })}
            readOnly={true}
          />
        </View>

        <View className="mb-[90px]">
          <CustomButton
            title="Update Profile"
            isLoading={isLoading}
            onPress={HandleChanges}
            disabled={!changes}
          />
        </View>
      </View>
    </View>
  );
};

export default MyAccount;
