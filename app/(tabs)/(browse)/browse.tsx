import SearchTabIcon from "@/assets/icons/searchTabIcon.svg";
import BrowserSignCard from "@/components/Cards/BrowserSignCard";
import { images } from "@/constants/images";
import { useUserData } from "@/context/UserDataProvider";
import _http from "@/utils/_http";
import { Link, useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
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
  const ITEM_HORIZONTAL_PADDING = 18;

  const itemWidth = (screenWidth - ITEM_HORIZONTAL_PADDING * 2 - ITEM_GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

  const filterBasedOnCategoryHandler = async (item: string) => {
    setFilterLoading(true);
    try {
      const res = await _http.get(`/sign_detection/signboard/bycategory/?c=${item}`);
      setFilteredData(res.data);
      Toast.show({
        type: "success",
        text1: `List of ${item}`,
        visibilityTime: 1500,
      });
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
          text1: detail || "Something went wrong",
          text2: "Please try again later.",
          visibilityTime: 2000,
        });
      }
    } finally {
      setFilterLoading(false);
    }
  };

  const getcategoryHandler = async () => {
    setLoading(true);
    try {
      const res = await _http.get("/sign_detection/signboard/categories");
      setGetCategory(res.data);
    } catch (err: any) {
      console.log(err);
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
          text1: detail || "Something went wrong",
          text2: "Please try again later.",
          visibilityTime: 2000,
        });
      }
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
      <View className="flex-row justify-between items-center">
        <View className="flex-row gap-4 items-center">
          <TouchableOpacity onPress={() => router.back()} className="justify-center items-center">
            <ArrowLeft size={24} color="#364B5D" strokeWidth={1} />
          </TouchableOpacity>

          <Text className="text-primary text-[26px] font-semibold">Browse Signs</Text>
        </View>
        <Link href="/search">
          <SearchTabIcon width={31} height={31} />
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
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 90 }}
        ListEmptyComponent={() => (
          <View className="flex-1 justify-center items-center">
            <Image source={images.noSearch} style={{ width: 300, height: 300, resizeMode: "contain" }} />
            <Text className="text-primary text-lg mt-4 text-center">No Sign Available...</Text>
          </View>
        )}
      />
    </View>
  );
};

export default BrowseScreen;
