import { UserDataProvider } from "@/context/UserDataProvider";
import { Stack } from "expo-router";
import React from "react";

const CameraLayout = () => {
  return (
    <UserDataProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </UserDataProvider>
  );
};

export default CameraLayout;
