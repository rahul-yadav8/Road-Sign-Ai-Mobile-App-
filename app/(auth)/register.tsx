import InputField from "@/components/CustomInputFields/InputField";
import CustomButton from "@/components/UI/CustomButton";
import LogoHeader from "@/components/UI/LogoHeader";
import _nonAuthHttp from "@/utils/_nonAuthHttp";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const RegisterScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const router = useRouter();

  const insets = useSafeAreaInsets();

  const handleSignUp = async () => {
    if (
      formData.firstName === "" ||
      formData.email === "" ||
      formData.password === "" ||
      formData.lastName === ""
    ) {
      Toast.show({
        type: "error",
        text1: "Please fill all the input fields",
        visibilityTime: 1500,
      });
      return;
    }

    setIsLoading(true);
    try {
      await _nonAuthHttp.post("api/auth/register", {
        first_name: formData?.firstName,
        last_name: formData?.lastName,
        email: formData?.email,
        password: formData?.password,
      });
      Toast.show({
        type: "success",
        text1: "Register Successfully",
        visibilityTime: 1500,
        onHide: () => {
          router.push("/login");
        },
      });

      setFormData({ firstName: "", lastName: "", email: "", password: "" });
    } catch (err: any) {
      console.log("API Error:", err);

      if (err.response) {
        // Backend returned an error (4xx/5xx)
        const errorData = err.response.data;
        console.log("Backend error data:", errorData);

        const message =
          errorData?.detail || errorData?.error || `Something went wrong (Error ${err.response.status})`;

        Toast.show({
          type: "error",
          text1: message,
          text2: "Please check your email or password.",
          visibilityTime: 2000,
        });
      } else if (err.request) {
        // Request made but no response
        console.log("No response received:", err.request);

        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        // Client-side / Axios setup error
        console.log("Request setup error:", err.message);

        Toast.show({
          type: "error",
          text1: err.message || "Something Went Wrong",
          text2: "Please check your email or password.",
          visibilityTime: 2000,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginToggle = () => {
    router.push("/login");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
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
                <TouchableOpacity className="flex-1 justify-center items-center bg-[#fff] rounded-[6.8px] w-[184px] h-[36px]">
                  <Text className="text-[#232447] text-[16px] font-normal leading-[150%] tracking-[-0.32px]">
                    Sign up
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleLoginToggle}
                  className="flex-1 justify-center items-center w-[184px] h-[36px]"
                >
                  <Text className="text-[#232447] text-[16px] font-normal leading-[150%] tracking-[-0.32px]">
                    Login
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
                <CustomButton title="Register" onPress={handleSignUp} isLoading={isLoading} />
              </View>
            </View>
          </View>
          {/* term and condition section */}
          <View>
            <Text
              className="text-[14px] font-normal text-[#6C7278] text-center"
              style={{ marginBottom: insets.bottom + 20 }}
            >
              By signing up, you agree to the{" "}
              <Text className="text-center font-bold text-[#111827]">Terms of Service</Text> and{" "}
              <Text className="text-center font-bold text-[#111827]">Data Processing Agreement</Text>
            </Text>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default RegisterScreen;
