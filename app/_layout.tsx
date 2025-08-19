import { UserDataProvider } from "@/context/UserDataProvider";
import { Stack } from "expo-router";
import { Platform, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import "./globals.css";

export default function RootLayout() {
  return (
    <UserDataProvider>
      <StatusBar barStyle="dark-content" />

      <SafeAreaView
        style={{
          flex: 1,
          paddingTop: Platform.OS === "android" ? 20 : 0,
        }}
      >
        <Stack>
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="camera" options={{ headerShown: false }} />
          <Stack.Screen name="preview" options={{ headerShown: false }} />
        </Stack>
        <Toast />
      </SafeAreaView>
    </UserDataProvider>
  );
}
