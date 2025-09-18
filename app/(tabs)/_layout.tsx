import BrowseTabIcon from "@/components/CustomSvg/BrowseTabIcon";
import HistoryTabIcon from "@/components/CustomSvg/HistoryTabIcon";
import HomeTabIcon from "@/components/CustomSvg/HomeTabIcon";
import ProfileTabIcon from "@/components/CustomSvg/ProfileTabIcon";
import NoInternet from "@/components/UI/NoInternet";
import { UserDataProvider } from "@/context/UserDataProvider";
import NetInfo from "@react-native-community/netinfo";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useNavigationState, useRoute } from "@react-navigation/native";
import { withLayoutContext } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";

const TabIcon = ({ icon: Icon, title, name }: any) => {
  const route = useRoute();
  const state = useNavigationState((state) => state);

  // find active route
  const currentRoute = state.routes[state.index].name;
  const isActive = currentRoute === name;

  const tintColor = isActive ? "#FF0000" : "#9BB2C5";
  const textColor = isActive ? "#FF0000" : "#364B5D";

  return (
    <View className="flex justify-center items-center">
      <Icon width={31.3} height={31.3} stroke={tintColor} />
      <Text className="text-[15.2px] mt-[4px] font-normal" style={{ color: textColor }}>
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

const { Navigator } = createMaterialTopTabNavigator();
const SwipeableTabs = withLayoutContext(Navigator);

const TabLayout = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = state.isInternetReachable ?? state.isConnected ?? false;
      setIsConnected(connected);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <UserDataProvider>
      <NoInternet isConnected={isConnected} />

      <SwipeableTabs
        tabBarPosition="bottom"
        screenOptions={{
          swipeEnabled: true,
          tabBarShowLabel: false,
          tabBarStyle: {
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "#fff",
            elevation: 10, // Android shadow
            borderTopWidth: 0.5, // iOS subtle border
            borderTopColor: "#ccc",
          },
          tabBarItemStyle: {
            height: "100%",
            justifyContent: "center",
            alignItems: "center",
          },
          tabBarIndicatorStyle: {
            // backgroundColor: "#FF0000",
            height: 0,
            backgroundColor: "transparent",
          },
        }}
      >
        {tabScreens.map(({ name, title, icon }) => (
          <SwipeableTabs.Screen
            key={name}
            name={name}
            options={{
              headerShown: false,
              tabBarIcon: () => <TabIcon icon={icon} title={title} name={name} />,
            }}
          />
        ))}
      </SwipeableTabs>
    </UserDataProvider>
  );
};

export default TabLayout;
