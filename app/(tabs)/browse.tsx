import BrowserSignCard from "@/components/BrowserSignCard";
import { icons } from "@/constants/icons";
import React, { useState } from "react";
import { FlatList, Image, Pressable, ScrollView, Text, View } from "react-native";

const Browse = () => {
  const [currentFilter, setCurrentFilter] = useState("all");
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
          <Image source={icons.search} className="w-[31px] h-[31px]" />
        </View>

        {/* filter section */}
        <View className="my-8 border-b border-[#BECDDA] flex flex-row gap-[15px] pb-2">
          <Pressable
            className={`${
              currentFilter === "all"
                ? "px-3 flex justify-center items-center h-[23px] rounded-[4px] bg-[#E53935]"
                : ""
            }`}
            onPress={() => setCurrentFilter("all")}
          >
            <Text
              className={`text-primary font-medium text-[16px] ${
                currentFilter === "all" ? "text-white" : ""
              }`}
            >
              All
            </Text>
          </Pressable>

          <Pressable
            className={`${
              currentFilter === "warning"
                ? "px-3 flex justify-center items-center h-[23px] rounded-[4px] bg-[#E53935]"
                : ""
            }`}
            onPress={() => setCurrentFilter("warning")}
          >
            <Text
              className={`text-primary font-medium text-[16px] ${
                currentFilter === "warning" ? "text-white" : ""
              }`}
            >
              Warning
            </Text>
          </Pressable>

          <Pressable
            className={`${
              currentFilter === "mandatory"
                ? "px-3 flex justify-center items-center h-[23px] rounded-[4px] bg-[#E53935]"
                : ""
            }`}
            onPress={() => setCurrentFilter("mandatory")}
          >
            <Text
              className={`text-primary font-medium text-[16px] ${
                currentFilter === "mandatory" ? "text-white" : ""
              }`}
            >
              Mandatory
            </Text>
          </Pressable>
          <Pressable
            className={`${
              currentFilter === "information"
                ? "px-3 flex justify-center items-center h-[23px] rounded-[4px] bg-[#E53935]"
                : ""
            }`}
            onPress={() => setCurrentFilter("information")}
          >
            <Text
              className={`text-primary font-medium text-[16px] ${
                currentFilter === "information" ? "text-white" : ""
              }`}
            >
              Information
            </Text>
          </Pressable>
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

export default Browse;
