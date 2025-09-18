import BrowserSignCard from "@/components/Cards/BrowserSignCard";
import SearchBar from "@/components/UI/SearchBar";
import { images } from "@/constants/images";
import { useUserData } from "@/context/UserDataProvider";
import _http from "@/utils/_http";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, FlatList, Image, Text, View } from "react-native";
import Toast from "react-native-toast-message";

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const { signData } = useUserData();
  const screenWidth = Dimensions.get("window").width;
  const ITEM_GAP = 8;
  const NUM_COLUMNS = 4;
  const ITEM_HORIZONTAL_PADDING = 18; // from your parent View

  const itemWidth = (screenWidth - ITEM_HORIZONTAL_PADDING * 2 - ITEM_GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

  // const filtering = signData.filter((item: any) =>
  //   item.name.toLowerCase().trim().includes(searchQuery.toLowerCase().trim())
  // );

  const searchSignHandler = async (query: string) => {
    const trimmedQuery = query.trim();
    if (trimmedQuery === "") {
      setSearchResults([]);
      return;
    }
    setSearchLoading(true);
    try {
      const res = await _http.get(`/sign_detection/signboard/search/?q=${query}`);
      setSearchResults(res.data);
      // Toast.show({
      //   type: "success",
      //   text1: `Search results for "${query}"`,
      //   visibilityTime: 1500,
      // });
    } catch (err: any) {
      const detail: string | undefined = err?.response?.data?.detail;
      if (err.message === "Network Error" || !err.response) {
        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        Toast.show({
          type: "error",
          text1: detail || "Something Went Wrong",
          visibilityTime: 2000,
        });
      }
    } finally {
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (searchQuery.trim() !== "") {
        setHasSearched(true);
        searchSignHandler(searchQuery);
      } else {
        setHasSearched(false);
        setSearchResults([]);
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [searchQuery]);

  return (
    <View className="px-[18px] bg-[#fff] pb-[90px] h-full">
      <SearchBar
        placeholder="Search here"
        value={searchQuery}
        onChangeText={(text: string) => setSearchQuery(text)}
      />

      {searchLoading && (
        <View className="flex-1 justify-center items-center mt-10">
          <ActivityIndicator size="large" color="#0000ff" />
          <Text className="text-primary text-lg mt-4 text-center">Searching...</Text>
        </View>
      )}
      {!searchLoading && (
        <FlatList
          data={searchQuery ? searchResults : signData}
          keyExtractor={(item) => item.id.toString()}
          numColumns={4}
          columnWrapperStyle={{
            justifyContent: "flex-start",
            gap: 8,
          }}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 90 }}
          renderItem={({ item }) => (
            <BrowserSignCard
              id={item.id}
              browserSignTitle={item.name}
              browserSignImg={item.image_url}
              description={item?.description}
              width={itemWidth}
            />
          )}
          ListHeaderComponent={() =>
            hasSearched ? (
              searchResults.length > 0 ? (
                <Text className="text-primary font-semibold text-xl my-[32px]">
                  {`${searchResults.length} Matching Result`}
                </Text>
              ) : null
            ) : signData.length > 0 ? (
              <Text className="text-primary font-semibold text-xl my-[32px]">Recommended</Text>
            ) : null
          }
          ListEmptyComponent={() => (
            <View className="flex-1 justify-center items-center">
              <Image source={images.noSearch} style={{ width: 300, height: 300, resizeMode: "contain" }} />
              <Text className="text-primary text-lg mt-4 text-center">No Sign data found...</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default SearchScreen;
