import BrowserSignCard from "@/components/Cards/BrowserSignCard";
import SearchBar from "@/components/UI/SearchBar";
import { images } from "@/constants/images";
import { useUserData } from "@/context/UserDataProvider";
import React, { useState } from "react";
import { Dimensions, FlatList, Image, Text, View } from "react-native";

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { signData } = useUserData();
  const screenWidth = Dimensions.get("window").width;
  const ITEM_GAP = 8;
  const NUM_COLUMNS = 4;
  const ITEM_HORIZONTAL_PADDING = 18; // from your parent View

  const itemWidth = (screenWidth - ITEM_HORIZONTAL_PADDING * 2 - ITEM_GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

  const filtering = signData.filter((item: any) =>
    item.name.toLowerCase().trim().includes(searchQuery.toLowerCase().trim())
  );

  return (
    <View className="px-[18px] bg-[#fff] pb-[90px] h-full">
      <SearchBar
        placeholder="Search here"
        value={searchQuery}
        onChangeText={(text: string) => setSearchQuery(text)}
      />
      <FlatList
        data={searchQuery ? filtering : signData}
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
            id={item.id}
            browserSignTitle={item.name}
            browserSignImg={item.image_url}
            description={item?.description}
            width={itemWidth}
          />
        )}
        ListHeaderComponent={() => (
          <View>
            <Text className="text-primary font-semibold text-[20px] my-[32px]">Recommended</Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <View className="flex-1 justify-center items-center">
            <Image source={images.noSearch} style={{ width: 300, height: 300, resizeMode: "contain" }} />
            <Text className="text-primary text-lg mt-4 text-center">No Sign data found...</Text>
          </View>
        )}
      />
    </View>
  );
};

export default SearchScreen;
