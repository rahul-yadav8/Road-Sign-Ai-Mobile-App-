import InputField from "@/components/CustomInputFields/InputField";
import CustomButton from "@/components/UI/CustomButton";
import LogoHeader from "@/components/UI/LogoHeader";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const RegisterScreen = () => {
  const [isLogin, setIsLogin] = useState("signup");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const router = useRouter();

  const handleSignUp = () => {
    console.log("user data", formData);
  };

  const hadleSignToggle = () => {
    // setIsLogin("signup");
  };

  const handleLoginToggle = () => {
    router.push("/login");
  };

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid={true}
      extraScrollHeight={50}
      keyboardOpeningTime={0}
    >
      <View className="bg-[#fff] h-full flex-1 px-[18px] flex-col justify-between">
        <View>
          {/* logo header section */}
          <LogoHeader />
          <View className="mt-[36px] gap-[24px]">
            {/* get started section */}
            <View className="flex gap-[13.7px]">
              <Text className="text-[#1A1C1E] text-[36px] font-bold text-center leading-[130%] tracking-[-0.72px]">
                Get Started now
              </Text>
              <Text className="text-[12px] text-[#6C7278] font-normal leading-[150%] tracking-[-0.12px] text-center">
                Create an account to explore about our app
              </Text>
            </View>
            {/* signup and login section */}
            <View className="flex-row justify-between p-[2.26px] items-center bg-[#F5F6F9] border-[1.148px] border-[rgba(239,240,246,0.5)]">
              <TouchableOpacity
                className={` flex-1 justify-center items-center   ${
                  isLogin === "signup" ? "bg-[#fff] rounded-[6.8px]" : ""
                }  w-[184px] h-[36px]`}
              >
                <Text className="text-[#232447] text-[16px] font-normal leading-[150%] tracking-[-0.32px]">
                  Sign up
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleLoginToggle}
                className={`flex-1 justify-center items-center   ${
                  isLogin === "login" ? "bg-[#fff] rounded-[6.8px]" : ""
                }  w-[184px] h-[36px]`}
              >
                <Text className="text-[#232447] text-[16px] font-normal leading-[150%] tracking-[-0.32px]">
                  login
                </Text>
              </TouchableOpacity>
            </View>
            {/* Form Section */}
            <View className="flex flex-col gap-[18.3px]">
              <View className="flex-row gap-x-[18px]">
                <View className="flex-1">
                  <InputField
                    placeholder="First Name"
                    value={formData.firstName}
                    onChangeText={(text: string) => setFormData({ ...formData, firstName: text })}
                    label="First Name"
                  />
                </View>
                <View className="flex-1">
                  <InputField
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChangeText={(text: string) => setFormData({ ...formData, lastName: text })}
                    label="Last Name"
                  />
                </View>
              </View>

              <InputField
                placeholder="Email"
                value={formData.email}
                onChangeText={(text: string) => setFormData({ ...formData, email: text })}
                label="Email"
                isPasswordShow={false}
              />
              <InputField
                placeholder="******"
                value={formData.password}
                onChangeText={(text: string) => setFormData({ ...formData, password: text })}
                label="Password"
                isPasswordShow={true}
              />
            </View>
            {/* Button Section */}
            <View className="mt-[7.5px]">
              <CustomButton title="Register" onPress={handleSignUp} />
            </View>
          </View>
        </View>
        {/* term and condition section */}
        <Text className="text-[14px] font-normal text-[#6C7278] text-center mb-[56px]">
          By signing up, you agree to the{" "}
          <Text className="text-center font-bold text-[#111827]">Terms of Service</Text> and{" "}
          <Text className="text-center font-bold text-[#111827]">Data Processing Agreement</Text>
        </Text>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default RegisterScreen;
