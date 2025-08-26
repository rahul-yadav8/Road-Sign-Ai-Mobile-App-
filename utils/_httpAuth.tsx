import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from "expo-router";
import { jwtDecode } from "jwt-decode";

const _httpAuth = axios.create({
  baseURL: process.env.EXPO_PUBLIC_MAIN_API_URL, // use EXPO_PUBLIC_ prefix for env vars
});

// Add a request interceptor to include the JWT token in the headers
_httpAuth.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("jwtToken");

    if (!token) {
      router.replace("/login");
      return Promise.reject("No token in AsyncStorage");
    }

    // Decode and check expiry
    const decodedToken: any = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    if (decodedToken.exp < currentTime) {
      await AsyncStorage.multiRemove(["jwtToken", "jwtTokenExpires", "key", "UserImage"]);

      router.replace("/login");
      return Promise.reject("Session expired. Please log in again.");
    }

    config.headers.Authorization = `Bearer ${token}`;
    config.headers["X-App-Platform"] = "React Native";
    config.headers["X-Frontend-Domain"] = process.env.EXPO_PUBLIC_FrontEnd_URL;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default _httpAuth;
