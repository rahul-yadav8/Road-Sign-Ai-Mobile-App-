import InputBox from "@/components/CustomInputFields/InputBox";
import PhoneInput from "@/components/CustomInputFields/PhoneInput";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const MyAccount = () => {
  return (
    <View className="bg-[#F9F9F9] h-full px-[18px]">
      {/* header */}
      <View className="relative justify-center items-center mb-[24px]">
        <Image source={icons.arrowLeft} className=" flex justify-start absolute left-0" tintColor="black" />
        <Text className="text-[#181D27] text-[16px] font-medium leading-[22px] ">Bio-data</Text>
      </View>

      {/* image and user details section */}
      <View className="flex-col justify-center items-center">
        <Image source={images.UserImage} className="w-[82px] h-[82px] rounded-full" />
        <View className="my-[45px]">
          <Text className="text-[#181D27] font-bold text-center text-[18px] leading-[27px]">John Doe</Text>
          <Text className="text-[#ABABAB] font-normal text-[15px] text-center leading-[22px]">
            doejohn@roadsignai
          </Text>
        </View>
      </View>

      {/* user detail fill section */}
      <View className="flex flex-col gap-[20px]">
        <InputBox
          placeholder={"What's your first name?"}
          value={""}
          onChangeText={(text: string) => console.log(text)}
        />
        <InputBox
          placeholder={"What's your last name?"}
          value={""}
          onChangeText={(text: string) => console.log(text)}
        />
        <PhoneInput countryCode="+91" value={""} onChangeText={(text: string) => console.log(text)} />

        <InputBox placeholder={"Email ID"} value={""} onChangeText={(text: string) => console.log(text)} />
      </View>
      <TouchableOpacity className="bg-[#E53935] rounded-[12px] flex-row justify-center items-center h-[64px] mt-[86px]">
        <Text className="text-[#fff] text-[16px] font-normal">Update Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MyAccount;
