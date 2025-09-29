import InputField from "@/components/CustomInputFields/InputField";
import CustomButton from "@/components/UI/CustomButton";
import LogoHeader from "@/components/UI/LogoHeader";
import _nonAuthHttp from "@/utils/_nonAuthHttp";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Checkbox } from "expo-checkbox";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const LoginScreen = () => {
  const [isChecked, setChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();

  const insets = useSafeAreaInsets();

  const handleLogin = async () => {
    if (formData.email === "" || formData.password === "") {
      Toast.show({
        type: "error",
        text1: "Please fill all the input fields",
        visibilityTime: 1500,
      });
      return;
    }
    setIsLoading(true);
    try {
      const response = await _nonAuthHttp.post("/api/auth/login", {
        ...formData,
      });
      await AsyncStorage.setItem("jwtToken", response?.data?.token);
      await AsyncStorage.setItem("user", JSON.stringify(response?.data?.user));
      Toast.show({
        type: "success",
        text1: "Login successful",
        visibilityTime: 1500,
        onHide: () => {
          router.push("/home");
        },
      });

      setFormData({ email: "", password: "" });
      if (isChecked) {
        await AsyncStorage.setItem("isLoggedIn", "true");
      } else {
        await AsyncStorage.removeItem("isLoggedIn");
      }
    } catch (err: any) {
      console.log("Login Error:", err);

      if (err.response) {
        // Backend responded with error (4xx/5xx)
        const errorData = err.response.data;
        console.log("Backend login error data:", errorData);

        const message =
          errorData?.detail || errorData?.error || `Login failed (Error ${err.response.status})`;

        Toast.show({
          type: "error",
          text1: message,
          text2: "Please check your email and password.",
          visibilityTime: 2000,
        });
      } else if (err.request) {
        // Request sent, no response received
        console.log(" No response from server during login:", err.request);

        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        // Something else went wrong (Axios setup / client-side)
        console.log(" Login setup error:", err.message);

        Toast.show({
          type: "error",
          text1: err.message || "Login Failed",
          text2: "Please check your email and password.",
          visibilityTime: 2000,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const hadleSignToggle = () => {
    router.push("/register");
  };

  useEffect(() => {
    const clearLocalStorage = async () => {
      await AsyncStorage.clear();
    };
    clearLocalStorage();
  }, []);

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
                <TouchableOpacity
                  onPress={hadleSignToggle}
                  className="flex-1 justify-center items-center w-[184px] h-[36px]"
                >
                  <Text className="text-[#232447] text-[16px] font-normal leading-[150%] tracking-[-0.32px]">
                    Sign Up
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 justify-center items-center bg-[#fff] rounded-[6.8px] w-[184px] h-[36px]">
                  <Text className="text-[#232447] text-[16px] font-normal leading-[150%] tracking-[-0.32px]">
                    Login
                  </Text>
                </TouchableOpacity>
              </View>
              {/* Form Section */}
              <View className="flex flex-col gap-[18.3px]">
                <InputField
                  placeholder="Email"
                  value={formData.email}
                  onChangeText={(text: string) => setFormData({ ...formData, email: text })}
                  label="Email"
                  isPasswordShow={false}
                  keyboardType="email-address"
                />
                <InputField
                  placeholder="******"
                  value={formData.password}
                  onChangeText={(text: string) => setFormData({ ...formData, password: text })}
                  label="Password"
                  isPasswordShow={true}
                />

                {/* forgot password section */}

                <View className="flex-row items-center justify-between">
                  <Pressable
                    className="flex-row items-center gap-2"
                    onPress={() => setChecked((prev) => !prev)}
                  >
                    <Checkbox
                      value={isChecked}
                      onValueChange={setChecked}
                      style={{ width: 15, height: 15 }}
                      color={isChecked ? "#007AFF" : undefined}
                    />
                    <Text className="text-[#6C7278] text-[12px] font-normal">Remember me</Text>
                  </Pressable>
                  {/* <Text className="text-[12px] font-normal text-[#565656] ">Forgot Password ?</Text> */}
                </View>
              </View>
              {/* Button Section */}
              <View className="mt-[7.5px]">
                <CustomButton title="Login" onPress={handleLogin} isLoading={isLoading} />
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

export default LoginScreen;
