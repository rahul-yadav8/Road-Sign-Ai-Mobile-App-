import { Stack } from "expo-router";
import React from "react";

const HistoryLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="history" options={{ headerShown: false }} />
      <Stack.Screen name="details/[id]" options={{ headerShown: false }} />
    </Stack>
  );
};

export default HistoryLayout;
