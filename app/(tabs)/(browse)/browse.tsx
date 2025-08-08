import BrowserSignCard from "@/components/Cards/BrowserSignCard";
import { icons } from "@/constants/icons";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import { Dimensions, FlatList, Image, Pressable, Text, View } from "react-native";

const BrowseScreen = () => {
  const [currentFilter, setCurrentFilter] = useState("all");
  const router = useRouter();

  const screenWidth = Dimensions.get("window").width;
  const ITEM_GAP = 8;
  const NUM_COLUMNS = 4;
  const ITEM_HORIZONTAL_PADDING = 18; // from your parent View

  const itemWidth = (screenWidth - ITEM_HORIZONTAL_PADDING * 2 - ITEM_GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

  const browserSignData = [
    { id: 1, browserSignTitle: "Stop", browserSignImg: icons.stopSign },
    { id: 2, browserSignTitle: "PEDESTRIANCROSSING", browserSignImg: icons.pedestrain },
    { id: 3, browserSignTitle: "NO ENTRY", browserSignImg: icons.noEntry },
    { id: 4, browserSignTitle: "NO U-TURN", browserSignImg: icons.uTurn },
    { id: 5, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
    { id: 6, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
    { id: 7, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
  ];

  return (
    <View className="px-[18px] bg-[#fff] pb-[90px] h-full">
      {/* top header */}
      <View className="flex-row justify-between">
        <View className="flex-row gap-4">
          <Image source={icons.arrowLeft} className="w-[24px] h-[24px]" />
          <Text className="text-primary text-[26px] font-semibold leading-[22px]">Browse Signs</Text>
        </View>
        <Link href="/search">
          <Image
            source={icons.search}
            className="w-[31px] h-[31px]"
            style={{ width: 31, height: 31, tintColor: "#364B5D" }} // Make sure to use 'style' instead of 'className' if not using Tailwind RN
          />
        </Link>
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
            className={`text-primary font-medium text-[16px] ${currentFilter === "all" ? "text-white" : ""}`}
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
          justifyContent: "flex-start",
          gap: 8,
        }}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <BrowserSignCard {...item} width={itemWidth} />}
      />
    </View>
  );
};

export default BrowseScreen;
