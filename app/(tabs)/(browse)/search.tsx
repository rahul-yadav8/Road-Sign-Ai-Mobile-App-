import BrowserSignCard from "@/components/Cards/BrowserSignCard";
import SearchBar from "@/components/UI/SearchBar";
import { icons } from "@/constants/icons";
import React, { useState } from "react";
import { Dimensions, FlatList, Text, View } from "react-native";

const SearchScreen = () => {
  const [serchQuery, setSearchQuery] = useState("");

  const browserSignData = [
    { id: 1, browserSignTitle: "Stop", browserSignImg: icons.stopSign },
    { id: 2, browserSignTitle: "PEDESTRIANCROSSING", browserSignImg: icons.pedestrain },
    { id: 3, browserSignTitle: "NO ENTRY", browserSignImg: icons.noEntry },
    { id: 4, browserSignTitle: "NO U-TURN", browserSignImg: icons.uTurn },
    { id: 5, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
    { id: 6, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
    { id: 7, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
  ];

  const screenWidth = Dimensions.get("window").width;
  const ITEM_GAP = 8;
  const NUM_COLUMNS = 4;
  const ITEM_HORIZONTAL_PADDING = 18; // from your parent View

  const itemWidth = (screenWidth - ITEM_HORIZONTAL_PADDING * 2 - ITEM_GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

  return (
    <View className="px-[18px] bg-[#fff] pb-[90px] h-full">
      <SearchBar
        placeholder="Search here"
        value={serchQuery}
        onChangeText={(text: string) => setSearchQuery(text)}
      />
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
        ListHeaderComponent={() => (
          <View>
            <Text className="text-primary font-semibold text-[20px] my-[32px]">Recommended</Text>
          </View>
        )}
      />
    </View>
  );
};

export default SearchScreen;
