import { icons } from "@/constants/icons";
import { UserDataProvider } from "@/context/UserDataProvider";
import { Tabs } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";

const TabIcon = ({ icon, title, focused }: any) => {
  const tintColor = focused ? "#FF0000" : "#9BB2C5";
  const textColor = focused ? "#FF0000" : "#364B5D";

  return (
    <View className="flex justify-center items-center w-[112px] min-h-[60px] mt-10">
      <Image source={icon} className="w-[31px] h-[31px]" style={{ tintColor }} />
      <Text
        className="font-[12px] mt-[4px]"
        style={{
          color: textColor,
        }}
      >
        {title}
      </Text>
    </View>
  );
};

const tabScreens = [
  {
    name: "(home)",
    title: "Home",
    icon: icons.home,
  },
  {
    name: "(browse)",
    title: "Browse",
    icon: icons.search,
  },
  {
    name: "(history)",
    title: "History",
    icon: icons.history,
  },
  {
    name: "(profile)",
    title: "Profile",
    icon: icons.person,
  },
];

const TabLayout = () => {
  return (
    <UserDataProvider>
      <Tabs
        screenOptions={{
          tabBarShowLabel: false,
          tabBarStyle: {
            height: 78,
            position: "absolute",
            overflow: "hidden",
            backgroundColor: "#fff",
          },
          tabBarItemStyle: {
            height: "100%",
            justifyContent: "center",
            alignItems: "center",
          },
        }}
      >
        {tabScreens.map(({ name, title, icon }) => (
          <Tabs.Screen
            key={name}
            name={name}
            options={{
              title,
              headerShown: false,
              tabBarIcon: ({ focused }) => <TabIcon icon={icon} title={title} focused={focused} />,
            }}
          />
        ))}
      </Tabs>
    </UserDataProvider>
  );
};

export default TabLayout;
