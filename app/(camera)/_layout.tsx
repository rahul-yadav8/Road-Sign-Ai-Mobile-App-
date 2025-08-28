import { UserDataProvider } from "@/context/UserDataProvider";
import { Stack } from "expo-router";
import React from "react";

const _layout = () => {
  return (
    <UserDataProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </UserDataProvider>
  );
};

export default _layout;
