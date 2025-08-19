import { useUserData } from "@/context/UserDataProvider";
import _http from "@/utils/_http";
import { AntDesign } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";

const preview = () => {
  const { previewUri, location } = useLocalSearchParams<{ previewUri: string; location: string }>();
  const router = useRouter();
  const { startUpload, finishUpload, isUploading } = useUserData();

  const confirmPicture = async () => {
    if (!previewUri) return;
    startUpload();
    const formData = new FormData();
    formData.append("image", {
      uri: previewUri,
      type: "image/jpeg",
      name: "photo.jpg",
    } as any);
    formData.append("location", location || "Unknown Location");

    try {
      const res = await _http.post("/sign_detection/signboard/image/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      Toast.show({
        type: "success",
        text1: "Picture uploaded successfully",
        visibilityTime: 1500,
        onHide: () => {
          router.push("/home");
        },
      });
    } catch (err: any) {
      console.log("Upload error:", err);
      const detail: string | undefined = err?.response?.data?.detail;
      Toast.show({
        type: "error",
        text1: detail || "Upload failed",
        visibilityTime: 1500,
      });
    } finally {
      finishUpload();
    }
  };
  const cancelPreview = () => router.back();

  return (
    <View style={{ flex: 1, backgroundColor: "black" }}>
      <Image
        source={{ uri: previewUri }}
        style={{ flex: 1, resizeMode: "contain", position: "relative" }}
        className={` ${isUploading ? "opacity-50" : ""}`}
      />

      {isUploading && (
        <View className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
          <ActivityIndicator size="large" color="white" />
          <Text className="text-[#fff] font-bold text-[20px] mt-2 ml-4">Uploading...</Text>
        </View>
      )}
      <View style={styles.previewActions}>
        <Pressable
          onPress={cancelPreview}
          className={` ${isUploading ? "opacity-50" : ""}`}
          disabled={isUploading}
          style={styles.actionBtn}
        >
          <AntDesign name="close" size={40} color="red" />
        </Pressable>
        <Pressable
          onPress={confirmPicture}
          className={` ${isUploading ? "opacity-50" : ""}`}
          disabled={isUploading}
          style={styles.actionBtn}
        >
          <AntDesign name="check" size={40} color="green" />
        </Pressable>
      </View>
    </View>
  );
};

export default preview;

const styles = StyleSheet.create({
  previewActions: {
    position: "absolute",
    bottom: 40,
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  actionBtn: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 50,
  },
});
