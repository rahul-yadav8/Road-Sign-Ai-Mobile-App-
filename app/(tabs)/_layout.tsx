import BrowseTabIcon from "@/components/CustomSvg/BrowseTabIcon";
import HistoryTabIcon from "@/components/CustomSvg/HistoryTabIcon";
import HomeTabIcon from "@/components/CustomSvg/HomeTabIcon";
import ProfileTabIcon from "@/components/CustomSvg/ProfileTabIcon";
import { UserDataProvider } from "@/context/UserDataProvider";
import { Tabs } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const TabIcon = ({ icon: Icon, title, focused }: any) => {
  const tintColor = focused ? "#FF0000" : "#9BB2C5";
  const textColor = focused ? "#FF0000" : "#364B5D";

  return (
    <View className="flex justify-center items-center w-[112px] min-h-[60px] mt-10">
      <Icon width={31.3} height={31.3} stroke={tintColor} />
      <Text
        className="text-[15.2px] mt-[4px] font-normal"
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
    icon: HomeTabIcon,
  },
  {
    name: "(browse)",
    title: "Browse",
    icon: BrowseTabIcon,
  },
  {
    name: "(history)",
    title: "History",
    icon: HistoryTabIcon,
  },
  {
    name: "(profile)",
    title: "Profile",
    icon: ProfileTabIcon,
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
