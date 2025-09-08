import BrowserSignCard from "@/components/Cards/BrowserSignCard";
import { icons } from "@/constants/icons";
import { useUserData } from "@/context/UserDataProvider";
import _http from "@/utils/_http";
import { Link, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

const BrowseScreen = () => {
  const [currentFilter, setCurrentFilter] = useState("");
  const [getCategory, setGetCategory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [filterLoading, setFilterLoading] = useState(false);

  const router = useRouter();
  const { signData } = useUserData();

  const screenWidth = Dimensions.get("window").width;
  const ITEM_GAP = 8;
  const NUM_COLUMNS = 4;
  const ITEM_HORIZONTAL_PADDING = 18; // from your parent View

  const itemWidth = (screenWidth - ITEM_HORIZONTAL_PADDING * 2 - ITEM_GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

  const filterBasedOnCategoryHandler = async (item: string) => {
    setFilterLoading(true);
    try {
      const res = await _http.get(`/sign_detection/signboard/bycategory/?c=${item}`);
      setFilteredData(res.data);
      Toast.show({
        type: "success",
        text1: `List of ${item} data`,
        visibilityTime: 1500,
      });
    } catch (err: any) {
      const detail: string | undefined = err?.response?.data?.detail;
      Toast.show({
        type: "error",
        text1: detail,
        visibilityTime: 1500,
      });
    } finally {
      setFilterLoading(false);
    }
  };

  const getcategoryHandler = async () => {
    setLoading(true);
    try {
      const res = await _http.get("/sign_detection/signboard/categories");
      setGetCategory(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getcategoryHandler();
  }, []);

  const capitalizeEachWord = (str: string) => {
    return str
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };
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
      <View className="my-8 border-b border-[#BECDDA] pb-2">
        {loading && (
          <View>
            <ActivityIndicator size="small" color="#0000ff" />
            <Text>Loading categories...</Text>
          </View>
        )}

        {!loading && getCategory.length === 0 && <Text>No categories available.</Text>}

        {!loading && getCategory.length > 0 && (
          <View className="flex-row items-center justify-between gap-[15px]">
            <TouchableOpacity
              className={`px-3 flex justify-center items-center h-[30px] rounded-[6px] border
                ${currentFilter === "All" ? "bg-[#E53935] border-[#E53935]" : "border-gray-300"}`}
              onPress={() => (setCurrentFilter("All"), filterBasedOnCategoryHandler("All"))}
            >
              <Text
                className={`text-primary font-medium text-[14px] ${
                  currentFilter === "All" ? "text-white" : "text-black"
                }`}
              >
                All
              </Text>
            </TouchableOpacity>

            <FlatList
              data={getCategory}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => <View style={{ width: 15 }} />}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className={`px-3 flex justify-center items-center h-[30px] rounded-[6px] border
                ${currentFilter === item ? "bg-[#E53935] border-[#E53935]" : "border-gray-300"}`}
                  onPress={() => (setCurrentFilter(item), filterBasedOnCategoryHandler(item))}
                >
                  <Text
                    className={`text-primary font-medium text-[14px] ${
                      currentFilter === item ? "text-white" : "text-black"
                    }`}
                  >
                    {capitalizeEachWord(item || "")}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </View>

      {/* all available sign section */}
      <FlatList
        data={filteredData.length > 0 ? filteredData : signData}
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
