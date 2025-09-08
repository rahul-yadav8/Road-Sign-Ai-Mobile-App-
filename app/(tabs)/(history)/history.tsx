import HistoryCard from "@/components/Cards/HistoryCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useUserData } from "@/context/UserDataProvider";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";

const HistoryScreen = () => {
  const { historyData } = useUserData();
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <View className="flex-row items-center gap-4 px-[18px] py-3">
        <TouchableOpacity onPress={() => router.push("/home")} className="justify-center items-center">
          <Image source={icons.arrowLeft} className="w-[24px] h-[24px]" />
        </TouchableOpacity>
        <Text className="text-primary text-[26px] font-semibold leading-[22px]">History</Text>
      </View>

      <FlatList
        data={historyData}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 90, paddingHorizontal: 18 }}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        renderItem={({ item }) => <HistoryCard {...item} />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View className="flex-1 justify-center items-center">
            <Image source={images.noSearch} style={{ width: 300, height: 300, resizeMode: "contain" }} />
            <Text className="text-primary text-lg mt-4 text-center">No History data found...</Text>
          </View>
        )}
      />
    </View>
  );
};

export default HistoryScreen;
