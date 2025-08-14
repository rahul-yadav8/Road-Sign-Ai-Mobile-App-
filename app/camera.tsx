import { AntDesign, Feather, FontAwesome6 } from "@expo/vector-icons";
import { Camera, CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [mode, setMode] = useState<"picture" | "video">("picture");
  const cameraRef = useRef<CameraView>(null);
  const [torchOn, setTorchOn] = useState<boolean>(false);
  const [previewUri, setPreviewUri] = useState<string | null>(null);

  const router = useRouter();

  const toggleTorch = () => {
    if (facing === "front") {
      setFacing("back");
    }
    setTorchOn((prev) => !prev);
  };

  useEffect(() => {
    (async () => {
      await Camera.requestCameraPermissionsAsync();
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
      setPreviewUri(photo.uri);
    }
  };

  const confirmPicture = async () => {
    if (!previewUri) return;

    try {
      const formData = new FormData();
      formData.append("file", {
        uri: previewUri,
        type: "image/jpeg",
        name: "photo.jpg",
      } as any);

      const res = await fetch("YOUR_API_ENDPOINT_HERE", {
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer YOUR_TOKEN_HERE`,
        },
      });

      const data = await res.json();
      console.log("API response:", data);

      setPreviewUri(null); // back to camera
    } catch (error) {
      console.error("Error uploading image:", error);
    }
  };

  const cancelPreview = () => {
    setPreviewUri(null);
  };

  return (
    <View style={{ flex: 1 }}>
      {previewUri ? (
        // ---------- PREVIEW SCREEN ----------
        <View style={{ flex: 1, backgroundColor: "black" }}>
          <Image source={{ uri: previewUri }} style={{ flex: 1, resizeMode: "contain" }} />

          <View style={styles.previewActions}>
            <Pressable onPress={cancelPreview} style={styles.actionBtn}>
              <AntDesign name="close" size={40} color="red" />
            </Pressable>
            <Pressable onPress={confirmPicture} style={styles.actionBtn}>
              <AntDesign name="check" size={40} color="green" />
            </Pressable>
          </View>
        </View>
      ) : (
        // ---------- CAMERA SCREEN ----------
        <>
          <CameraView
            style={StyleSheet.absoluteFill}
            ref={cameraRef}
            facing={facing}
            enableTorch={torchOn}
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
              <Text
                style={{
                  color: "yellow",
                  marginBottom: 8,
                  fontWeight: "600",
                }}
              >
                {mode === "picture" ? "PHOTO" : "VIDEO"}
              </Text>
              <Pressable onPress={takePicture}>
                <View style={styles.shutterBtn}>
                  <View
                    style={[
                      styles.shutterBtnInner,
                      { backgroundColor: mode === "picture" ? "white" : "red" },
                    ]}
                  />
                </View>
              </Pressable>
            </View>

            <Pressable onPress={() => setFacing((prev) => (prev === "back" ? "front" : "back"))}>
              <FontAwesome6 name="rotate-left" size={28} color="white" />
            </Pressable>
          </View>
        </>
      )}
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
