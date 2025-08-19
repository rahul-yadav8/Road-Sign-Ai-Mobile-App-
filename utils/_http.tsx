import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from "expo-router"; // or your navigation method
import { jwtDecode } from "jwt-decode";

const _http = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL, // For Expo, use EXPO_PUBLIC_*
});

_http.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("jwtToken");
    if (!token) {
      router.replace("/login");
      return Promise.reject("No token in AsyncStorage");
    }

    // Decode JWT and check expiration
    const decodedToken: { exp: number } = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    if (decodedToken.exp < currentTime) {
      await AsyncStorage.multiRemove(["jwtToken", "jwtTokenExpires", "key", "UserImage"]);
      router.replace("/login");
      return Promise.reject("Your session has expired. Please log in again.");
    }

    config.headers.Authorization = `Bearer ${token}`;
    config.headers["X-App-Platform"] = "React Native";
    config.headers["X-Frontend-Domain"] = process.env.EXPO_PUBLIC_FrontEnd_URL;

    return config;
  },
  (error) => Promise.reject(error)
);

// 🔹 Response Interceptor (handles invalid/expired tokens returned by backend)
_http.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.multiRemove(["jwtToken", "jwtTokenExpires", "key", "UserImage"]);
      router.replace("/login");
      return Promise.reject("Unauthorized. Please log in again.");
    }
    return Promise.reject(error);
  }
);

export default _http;
