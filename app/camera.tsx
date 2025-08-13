import { AntDesign, Feather, FontAwesome6 } from "@expo/vector-icons";
import { Camera, CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [mode, setMode] = useState<"picture" | "video">("picture");
  const cameraRef = useRef<CameraView>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [hasMediaPermission, setHasMediaPermission] = useState<boolean | null>(null);
  const [torchOn, setTorchOn] = useState<boolean>(false);

  const router = useRouter();

  const toggleTorch = () => {
    if (facing === "front") {
      setFacing("back");
    }
    setTorchOn((prev) => !prev);
  };

  useEffect(() => {
    (async () => {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === "granted");

      const mediaStatus = await MediaLibrary.requestPermissionsAsync();
      setHasMediaPermission(mediaStatus.status === "granted");
    })();
  }, []);

  if (!permission) return <Text>Loading permissions...</Text>;
  if (!permission.granted) {
    return (
      <View>
        <Text>No access to camera</Text>
        <Pressable onPress={requestPermission}>
          <Text>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      console.log("Photo taken:", photo?.uri);

      if (hasMediaPermission) {
        try {
          await MediaLibrary.saveToLibraryAsync(photo.uri);
          console.log("✅ Photo saved to gallery!");
        } catch (error) {
          console.log("❌ Error saving photo:", error);
        }
      } else {
        console.log("⚠️ No media permission, can't save photo.");
      }
    }
  };

  const toggleFacing = () => {
    setFacing((prev) => (prev === "back" ? "front" : "back"));
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Camera fills background */}
      <CameraView
        style={StyleSheet.absoluteFill}
        ref={cameraRef}
        facing={facing}
        enableTorch={torchOn} // This turns on the flashlight in preview
        autofocus="on"
      />

      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()}>
          <AntDesign name="arrowleft" size={24} color="white" />
        </Pressable>
        <Pressable onPress={toggleTorch}>
          <Feather name="zap" size={24} color={torchOn ? "yellow" : "white"} />
        </Pressable>
      </View>

      {/* Bottom bar */}
      <View style={styles.bottomBar}>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "white", fontSize: 16 }}>Cancel</Text>
        </Pressable>

        <View style={{ alignItems: "center" }}>
          <Text style={{ color: "yellow", marginBottom: 8, fontWeight: "600" }}>
            {mode === "picture" ? "PHOTO" : "VIDEO"}
          </Text>
          <Pressable onPress={takePicture}>
            <View style={styles.shutterBtn}>
              <View
                style={[styles.shutterBtnInner, { backgroundColor: mode === "picture" ? "white" : "red" }]}
              />
            </View>
          </Pressable>
        </View>

        <Pressable onPress={toggleFacing}>
          <FontAwesome6 name="rotate-left" size={28} color="white" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    position: "absolute",
    top: 40,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    zIndex: 2,
  },
  bottomBar: {
    position: "absolute",
    bottom: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 40,
  },
  shutterBtn: {
    borderWidth: 4,
    borderColor: "white",
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  shutterBtnInner: {
    width: 65,
    height: 65,
    borderRadius: 40,
  },
});
