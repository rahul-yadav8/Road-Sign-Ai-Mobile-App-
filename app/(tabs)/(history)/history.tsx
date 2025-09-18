import HistoryCard from "@/components/Cards/HistoryCard";
import { images } from "@/constants/images";
import { useUserData } from "@/context/UserDataProvider";
import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import React from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";

const HistoryScreen = () => {
  const { historyData } = useUserData();
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#fff] px-[18px] flex flex-col gap-8">
      <View className="flex-row items-center gap-4">
        <TouchableOpacity onPress={() => router.push("/home")} className="justify-center items-center">
          <ArrowLeft size={24} color="#364B5D" strokeWidth={1} />
        </TouchableOpacity>
        <Text className="text-primary text-[26px] font-semibold">History</Text>
      </View>

      <FlatList
        data={historyData}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 90 }}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        renderItem={({ item }) => <HistoryCard {...item} />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View className="flex-1 justify-center items-center">
            <Image source={images.noSearch} style={{ width: 300, height: 300, resizeMode: "contain" }} />
            <Text className="text-primary text-lg mt-4 text-center">No History found...</Text>
          </View>
        )}
      />
    </View>
  );
};

export default HistoryScreen;
