import BrowserSignCard from "@/components/BrowserSignCard";
import { icons } from "@/constants/icons";
import React from "react";
import { FlatList, Image, ScrollView, Text, View } from "react-native";

const Browser = () => {
  const browserSignData = [
    { id: 1, browserSignTitle: "Stop", browserSignImg: icons.stopSign },
    { id: 2, browserSignTitle: "PEDESTRIANCROSSING", browserSignImg: icons.pedestrain },
    { id: 3, browserSignTitle: "NO ENTRY", browserSignImg: icons.noEntry },
    { id: 4, browserSignTitle: "NO U-TURN", browserSignImg: icons.uTurn },
    { id: 5, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
    { id: 6, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
    { id: 7, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
    { id: 8, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
  ];
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ minHeight: "100%", paddingBottom: 90, backgroundColor: "#fff" }}
    >
      <View className="px-[18px]">
        {/* top header */}
        <View className="flex-row justify-between">
          <View className="flex-row gap-4">
            <Image source={icons.arrowLeft} />
            <Text className="text-primary text-[26px] font-semibold leading-[22px]">Browse Signs</Text>
          </View>
          <Image source={icons.search} />
        </View>

        {/* navigation section */}
        <View className="my-8 border border-black">
          <Text>navigation</Text>
        </View>

        {/* all available sign section */}
        <FlatList
          data={browserSignData}
          keyExtractor={(item) => item.id.toString()}
          numColumns={4}
          columnWrapperStyle={{
            justifyContent: "space-between",
            gap: 8,
          }}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          scrollEnabled={false}
          renderItem={({ item }) => <BrowserSignCard {...item} />}
        />
      </View>
    </ScrollView>
  );
};

export default Browser;
