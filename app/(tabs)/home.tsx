import BrowserSignCard from "@/components/Cards/BrowserSignCard";
import RecentActivityCard from "@/components/Cards/RecentActivityCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Image, ImageBackground, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();

  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });
      console.log(result);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImage(result?.assets[0]?.uri);
      }
    } catch (error) {
      console.error("Error picking image:", error);
    }
  };

  const recentActivity = [
    {
      id: 1,
      recentActivityTitle: "Signs Scanned",
      recentActivityCount: 12,
      recentActivityImg: icons.scanner,
    },
    {
      id: 2,
      recentActivityTitle: "History Entries",
      recentActivityCount: 8,
      recentActivityImg: icons.history,
    },
    { id: 3, recentActivityTitle: "Locations", recentActivityCount: 6, recentActivityImg: icons.location },
    { id: 4, recentActivityTitle: "Voice Queries", recentActivityCount: 4, recentActivityImg: icons.mico },
  ];
  const browserSignData = [
    { id: 1, browserSignTitle: "Stop", browserSignImg: icons.stopSign },
    { id: 2, browserSignTitle: "PEDESTRIANCROSSING", browserSignImg: icons.pedestrain },
    { id: 3, browserSignTitle: "NO ENTRY", browserSignImg: icons.noEntry },
    { id: 4, browserSignTitle: "NO U-TURN", browserSignImg: icons.uTurn },
    { id: 5, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
    { id: 6, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
    { id: 7, browserSignTitle: "Signs Scanned", browserSignImg: icons.search },
  ];

  // history api calling

  const fetchHistoryData = async () => {
    try {
      const response = await fetch(
        "https://vistaai-dev-api.dtskill.com/api/vista_ai_services/sign_detection/signboard/history",
        {
          method: "GET",
          headers: {
            // Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZXNzaW9uX2tleSI6Im5zM3A3NnNtcGlhbnpiZTZ2enc5enB2MzA0YzJvandrIiwiZXhwIjoxNzU1MzA2MTcyfQ.H2HkVGKHgAdqJ30GSLRsaw-X5nr0RFcunz4GHKxVa6w`,
            "X-Frontend-Domain": "https://vistaai-dev.dtskill.com",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const responseData = await response.json();
      // console.log("Fetched History Data:", responseData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchHistoryData();
  }, []);

  useEffect(() => {
    if (image) {
      console.log("Updated Image URI:", image);
    }
  }, [image]);

  function normalizeUri(uri?: string) {
    if (!uri) return undefined;
    try {
      // Decode twice in case it's double-encoded
      let decoded = decodeURIComponent(uri);
      decoded = decodeURIComponent(decoded);
      return decoded.startsWith("file://") ? decoded : `file://${decoded}`;
    } catch {
      return uri;
    }
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ minHeight: "100%", paddingBottom: 90, backgroundColor: "#fff" }}
    >
      <View className="gap-[32px] flex-1 px-[18px]">
        {/* header section */}
        <View className="flex-row justify-between py-[6px]">
          <View className="flex flex-col justify-center items-start gap-[8px]">
            <Text className="text-[#E53935] text-center font-bold text-[25px] leading-[22px]">
              RoadSign <Text className="text-[#805AF5]">AI</Text>
            </Text>
            <Text className="text-[15px] text-[#000] font-semibold leading-[15px] ">Ontario</Text>
          </View>
          <View className="flex-row justify-between gap-[20px]">
            <Image source={icons.mico} className="w-[24px] h-[24px]" />
            <TouchableOpacity onPress={() => router.push("/camera")}>
              <Image source={icons.camera} className="w-[24px] h-[24px]" />
            </TouchableOpacity>
          </View>
        </View>
        {/* recent activity section */}
        <View className="gap-[24px] mt-[-20px]">
          <View className="flex flex-row justify-between items-end">
            <Text className="text-xl text-primary font-normal leading-[22px]">Your Recent Activity</Text>
            <Image source={images.roadSignLogo} className="w-[61px] h-[49px]" />
          </View>
          <FlatList
            data={recentActivity}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={{
              justifyContent: "space-between",
              gap: 16,
            }}
            ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
            scrollEnabled={false}
            renderItem={({ item }) => <RecentActivityCard {...item} />}
          />
        </View>
        {/* Identify a Road Sign */}
        <View className="gap-[16px]">
          <Text className="text-primary text-[20px] font-semibold leading-[22px]">Identify a Road Sign</Text>

          <View className="flex-1 h-[124px] flex-row flex justify-center px-3 py-5 items-center gap-6 rounded-[10px] bg-[#E8EEF2]">
            <ImageBackground className="bg-[#364B5D] rounded-full w-[72px] h-[72px] p-1 flex justify-center items-center">
              {/* <Image source={icons.camera} className="w-[43px] h-[43px]" tintColor="#fff" /> */}
              <Image
                source={image ? { uri: normalizeUri(image) } : icons.camera}
                className="w-[43px] h-[43px]"
                tintColor="#fff"
                resizeMode="cover"
              />
            </ImageBackground>
            <View className="gap-6">
              <Text className="text-primary text-[20px] font-semibold leading-[22px]">Snap a Road Sign</Text>
              <View className="flex-row gap-2 flex-1">
                <TouchableOpacity
                  onPress={() => router.push("/camera")}
                  className="bg-[#E53935] py-2 px-[10px] h-[38px] rounded-[8px] flex justify-center items-center"
                >
                  <Text className="text-white text-[16px]  font-normal">Open Camera</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={pickImage}
                  className="bg-transparent py-2 px-[10px] h-[38px]  rounded-[8px] flex justify-center items-center border border-[#BBCBD8]"
                >
                  <Text className="text-black text-[16px]  font-normal">Upload Image</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* browser sign */}
        <View className="gap-[16px]">
          <View className="flex flex-row justify-between">
            <Text className="text-primary text-[20px] font-semibold leading-[22px]">Browse Signs</Text>
            <TouchableOpacity onPress={() => router.push("/browse")}>
              <Text className="text-[#D80621] text-[16px] font-normal leading-[22px]">View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-[16px]">
              {browserSignData?.map((item) => (
                <View key={item.id}>
                  <BrowserSignCard
                    browserSignTitle={item.browserSignTitle}
                    browserSignImg={item.browserSignImg}
                    id={item.id}
                  />
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
        {/* history section */}
        <View className="gap-[16px]">
          <View className="flex flex-row justify-between">
            <Text className="text-primary text-[20px] font-semibold leading-[22px]">History</Text>
            <TouchableOpacity onPress={() => router.push("/history")}>
              <Text className="text-[#D80621] text-[16px] font-normal leading-[22px]">View All</Text>
            </TouchableOpacity>
          </View>
          <View className="flex-1 h-[138px] flex-row px-3 py-5 items-center gap-6 rounded-[10px] bg-[#E8EEF2]">
            <Image source={icons.stopSign} className="w-[72px] h-[72px]" />
            <View className="gap-6">
              <Text className="text-primary text-[20px] font-semibold leading-[22px]">Stop Sign</Text>
              <View className="gap-2">
                <Text className="text-primary text-[16px] font-normal leading-[22px]">
                  Detected : Today, 9:24 AM
                </Text>
                <Text className="text-primary text-[16px] font-normal leading-[22px]">
                  Location: Toronto, ON
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
