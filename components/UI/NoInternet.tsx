import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";

type NoInternetProps = {
  isConnected: boolean | null;
};

const NoInternet = ({ isConnected }: NoInternetProps) => {
  const [showBackOnline, setShowBackOnline] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (isConnected === false) {
      setWasOffline(true);
    }
    if (isConnected && wasOffline) {
      setShowBackOnline(true);
      const timer = setTimeout(() => {
        setShowBackOnline(false);
      }, 2000); // hide after 2s
      return () => clearTimeout(timer);
    }
  }, [isConnected]);

  if (isConnected === false) {
    return (
      <View className="flex justify-center items-center w-full bg-black">
        <Text className="text-white">No Internet Connection</Text>
      </View>
    );
  }

  if (showBackOnline) {
    return (
      <View className="flex justify-center items-center w-full bg-green-600">
        <Text className="text-white">Back Online</Text>
      </View>
    );
  }

  return null;
};

export default NoInternet;
