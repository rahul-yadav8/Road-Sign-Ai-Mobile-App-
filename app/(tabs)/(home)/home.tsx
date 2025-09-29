import RoadSignLogo from "@/assets/images/road_sign_logo.svg";
import BrowserSignCard from "@/components/Cards/BrowserSignCard";
import HistoryCard from "@/components/Cards/HistoryCard";
import RecentActivityCard from "@/components/Cards/RecentActivityCard";
import { icons } from "@/constants/icons";
import { useUserData } from "@/context/UserDataProvider";
import _http from "@/utils/_http";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { CameraIcon, Mic } from "lucide-react-native";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

export default function Home() {
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);
  const { signData, historyData } = useUserData();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [isPicking, setIsPicking] = useState(false);

  const { startUpload, finishUpload, isUploading, fetchHistoryData, loading } = useUserData();

  const fetchLocation = async (): Promise<string | undefined> => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission to access location was denied");
        return undefined;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});
      const addresses = await Location.reverseGeocodeAsync({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });

      if (addresses.length > 0) {
        const addr = addresses[0];
        return `${addr.city || addr.district || ""}, ${addr.country || ""}`;
      }

      return undefined;
    } catch (error) {
      console.log("Error fetching location:", error);
      return undefined;
    }
  };

  const uploadImageHandler = async (uri?: string, loc?: string) => {
    const finalImage = uri || image;
    if (!finalImage) {
      Toast.show({
        type: "error",
        text1: "Please select an image first",
        visibilityTime: 1500,
      });
      return;
    }

    startUpload();
    const formData = new FormData();
    formData.append("image", {
      uri: finalImage,
      type: "image/jpeg",
      name: "photo.jpg",
    } as any);
    formData.append("location", loc || "Unknown Location");

    try {
      const res = await _http.post("/sign_detection/signboard/image/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      Toast.show({
        type: "success",
        text1: "Picture uploaded successfully",
        visibilityTime: 1500,
        onHide: () => {
          router.push({
            pathname: "/(tabs)/(home)/signDetail",
            params: {
              title: res?.data?.response?.name,
              description: res?.data?.response?.description,
              image: res?.data?.response?.image_url?.replace(/\\/g, "/"),
              location: res?.data?.response?.location,
              detected_at: res?.data?.response?.detected_at,
            },
          });
        },
      });

      await fetchHistoryData();
    } catch (err: any) {
      console.log("Upload Error:", err);

      if (err.response) {
        // Backend responded with error (4xx/5xx)
        const errorData = err.response.data;
        console.log("Backend upload error data:", errorData);

        const message =
          errorData?.detail || errorData?.error || `Upload failed (Error ${err.response.status})`;

        Toast.show({
          type: "error",
          text1: message,
          visibilityTime: 1500,
        });
      } else if (err.request) {
        // Request sent, no response received
        console.log("No response from server during upload:", err.request);

        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        // Something else went wrong (Axios setup / client-side)
        console.log(" Upload setup error:", err.message);

        Toast.show({
          type: "error",
          text1: err.message || "Upload failed",
          visibilityTime: 1500,
        });
      }
    } finally {
      finishUpload();
    }
  };

  const pickImage = async () => {
    try {
      setIsPicking(true);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        const uri = result?.assets[0]?.uri;

        const currentLocation = await fetchLocation();

        setImage(uri);
        uploadImageHandler(uri, currentLocation);
      }
    } catch (error) {
      console.error("Error picking image:", error);
    } finally {
      setIsPicking(false);
    }
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await _http.get("/sign_detection/dashboard");
        setDashboardData(res.data);
      } catch (err: any) {
        console.log("Dashboard API Error:", err);

        if (err.response) {
          // Backend sent a response (4xx/5xx)
          const errorData = err.response.data;
          console.log("Backend error data:", errorData);

          const message = errorData?.detail || errorData?.error || `Error ${err.response.status}`;

          Toast.show({
            type: "error",
            text1: message,
            visibilityTime: 2000,
          });
        } else if (err.request) {
          // Request made, no response (server down / network issue)
          console.log("No response from server:", err.request);

          Toast.show({
            type: "error",
            text1: "No Internet Connection",
            text2: "Please check your connection and try again.",
            visibilityTime: 2000,
          });
        } else {
          // Axios config / client-side error
          console.log(" Request setup error:", err.message);

          Toast.show({
            type: "error",
            text1: err.message || "Something went wrong",
            visibilityTime: 2000,
          });
        }
      }
    };

    fetchDashboard();
  }, []);

  const recentActivity = [
    {
      id: 1,
      recentActivityTitle: "Signs Scanned",
      recentActivityCount: dashboardData?.scanned_signboards || 0,
      recentActivityImg: icons.scanner,
    },

    {
      id: 2,
      recentActivityTitle: "Locations",
      recentActivityCount: dashboardData?.total_location || 0,
      recentActivityImg: icons.location,
    },
  ];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ minHeight: "100%", paddingBottom: 90, backgroundColor: "#fff" }}
    >
      <View className="gap-[32px] flex-1 px-[18px]">
        {/* header section */}
        <View className="flex-row justify-between py-[6px]">
          <View className="flex flex-col justify-center items-start gap-[8px]">
            <Text className="text-[#E53935] text-center font-bold text-[25px]">
              RoadSign <Text className="text-[#805AF5]">AI</Text>
            </Text>
            <Text className="text-[15px] text-[#000] font-semibold leading-[15px] ">Ontario</Text>
          </View>
          <View className="flex-row justify-between gap-5">
            <Mic size={24} color="#364B5D" />
            <TouchableOpacity onPress={() => router.push("/camera")}>
              <CameraIcon size={24} color="#364B5D" />
            </TouchableOpacity>
          </View>
        </View>

        {/* recent activity section */}
        <View className="gap-6 mt-[-20px]">
          <View className="flex flex-row items-end justify-between">
            <Text className="text-xl text-primary font-normal leading-[22px]">Your Recent Activity</Text>
            <RoadSignLogo width={61} height={49} />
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
          <Text className="text-xl font-semibold text-primary">Identify a Road Sign</Text>

          <View className="w-full flex-row px-3 py-5 items-center gap-4 rounded-[10px] bg-[#E8EEF2]">
            {/* Camera Icon */}
            <ImageBackground className="bg-[#364B5D] rounded-full w-[72px] h-[72px] p-1 flex justify-center items-center">
              <CameraIcon size={43} color="#fff" />
            </ImageBackground>

            {/* Right side (title + buttons) */}
            <View className="flex-1 gap-4">
              <Text className="text-lg font-semibold text-primary">Snap a Road Sign</Text>

              {/* Buttons */}
              <View className="flex-row gap-2">
                <TouchableOpacity
                  onPress={() => router.push("/camera")}
                  className="flex-1 bg-[#E53935] py-2 px-3 h-[38px] rounded-[8px] justify-center items-center"
                >
                  <Text
                    className="flex-shrink text-base font-normal text-white"
                    numberOfLines={1}
                    adjustsFontSizeToFit
                  >
                    Open Camera
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={pickImage}
                  className="flex-1 bg-transparent py-2 px-3 h-[38px] rounded-[8px] justify-center items-center border border-[#BBCBD8]"
                >
                  <Text
                    className="flex-shrink text-base font-normal text-black"
                    numberOfLines={1}
                    adjustsFontSizeToFit
                  >
                    Upload Image
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Browser Signs */}
        <View className="gap-[16px]">
          <View className="flex flex-row justify-between">
            <Text className="text-primary text-[20px] font-semibold leading-[22px]">Browse Signs</Text>
            <TouchableOpacity onPress={() => router.push("/browse")}>
              <Text className="text-[#D80621] text-[16px] font-normal leading-[22px]">View All</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator size="small" color="#E53935" />
          ) : signData?.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row gap-[16px]">
                {signData.slice(0, 7).map((item: any) => (
                  <BrowserSignCard
                    key={item.id}
                    browserSignTitle={item?.name}
                    browserSignImg={item?.image_url}
                    id={item?.id}
                    description={item?.description}
                  />
                ))}
              </View>
            </ScrollView>
          ) : (
            <Text className="text-gray-400">No signs available</Text>
          )}
        </View>

        {/* history section */}
        <View className="gap-[16px]">
          <View className="flex flex-row justify-between">
            <Text className="text-primary text-[20px] font-semibold leading-[22px]">History</Text>
            <TouchableOpacity onPress={() => router.push("/history")}>
              <Text className="text-[#D80621] text-[16px] font-normal leading-[22px]">View All</Text>
            </TouchableOpacity>
          </View>
          {loading ? (
            <ActivityIndicator size="small" color="#E53935" />
          ) : historyData?.length > 0 ? (
            <View>
              {historyData?.slice(0, 1)?.map((item: any) => (
                <View key={item.id}>
                  <HistoryCard
                    name={item?.name}
                    image_url={item?.image_url}
                    id={item?.id}
                    detected_at={item?.detected_at}
                    description={item?.description}
                    location={item?.location}
                  />
                </View>
              ))}
            </View>
          ) : (
            <Text className="text-gray-400">No signs available</Text>
          )}
        </View>
      </View>

      {(isPicking || isUploading) && (
        <View className="absolute top-0 bottom-0 left-0 right-0 z-10 bg-[rgba(0,0,0,0.6)] justify-center items-center">
          <ActivityIndicator size="large" color="white" />
          <Text className="text-[#fff] text-[16px] mt-2 ml-4 mb-20">
            {isPicking ? "Preparing your image and fetching location..." : "Uploading image..."}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}
