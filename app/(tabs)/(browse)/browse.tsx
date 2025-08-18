import BrowserSignCard from "@/components/Cards/BrowserSignCard";
import { icons } from "@/constants/icons";
import { useUserData } from "@/context/UserDataProvider";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import { Dimensions, FlatList, Image, Pressable, Text, TouchableOpacity, View } from "react-native";

const BrowseScreen = () => {
  const [currentFilter, setCurrentFilter] = useState("all");
  const router = useRouter();
  const { signData } = useUserData();

  const screenWidth = Dimensions.get("window").width;
  const ITEM_GAP = 8;
  const NUM_COLUMNS = 4;
  const ITEM_HORIZONTAL_PADDING = 18; // from your parent View

  const itemWidth = (screenWidth - ITEM_HORIZONTAL_PADDING * 2 - ITEM_GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

  return (
    <View className="px-[18px] bg-[#fff] pb-[90px] h-full">
      {/* top header */}
      <View className="flex-row justify-between">
        <View className="flex-row gap-4">
          <TouchableOpacity onPress={() => router.back()} className="justify-center items-center">
            <Image source={icons.arrowLeft} className="w-[24px] h-[24px]" />
          </TouchableOpacity>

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
        data={signData}
        keyExtractor={(item) => item.id.toString()}
        numColumns={4}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 8,
        }}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <BrowserSignCard
            id={item?.id}
            browserSignTitle={item?.name}
            browserSignImg={item?.image_url}
            width={itemWidth}
            description={item?.description}
          />
        )}
      />
    </View>
  );
};

export default BrowseScreen;
