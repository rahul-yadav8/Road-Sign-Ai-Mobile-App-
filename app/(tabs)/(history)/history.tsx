import HistoryCard from "@/components/Cards/HistoryCard";
import { icons } from "@/constants/icons";
import { useUserData } from "@/context/UserDataProvider";
import React from "react";
import { FlatList, Image, ScrollView, Text, View } from "react-native";

const history = () => {
  const { historyData } = useUserData();

  const signHistoryData = [
    {
      id: 1,
      historySignTitle: "Stop Sign",
      historySignImg: icons.stopSign,
      time: "Today, 9:24 AM",
      location: "Toronto, ON",
    },
    {
      id: 2,
      historySignTitle: "Crosswalk",
      historySignImg: icons.pedestrain,
      time: "6/5/2025, 10:00 AM",
      location: "Vancouver, BC",
    },
    {
      id: 3,
      historySignTitle: "Red Light",
      historySignImg: icons.noEntry,
      time: "12/7/2025, 9:32 AM",
      location: "Montreal, QC",
    },
    {
      id: 4,
      historySignTitle: "Hump Sign",
      historySignImg: icons.uTurn,
      time: "6/5/2025, 10:00 AM",
      location: "Calgary, AB",
    },
    {
      id: 5,
      historySignTitle: "Speed Limit Sign",
      historySignImg: icons.uTurn,
      time: "6/5/2025, 10:00 AM",
      location: "Ottawa, ON",
    },
  ];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ minHeight: "100%", paddingBottom: 90, backgroundColor: "#fff" }}
    >
      <View className="gap-8 flex-1 px-[18px]">
        <View className="flex-row gap-4">
          <Image source={icons.arrowLeft} />
          <Text className="text-primary text-[26px] font-semibold leading-[22px]">History</Text>
        </View>
        <FlatList
          data={historyData}
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
          scrollEnabled={false}
          renderItem={({ item }) => <HistoryCard {...item} />}
        />
      </View>
    </ScrollView>
  );
};

export default history;
