import { useUserData } from "@/context/UserDataProvider";
import _http from "@/utils/_http";
import { AntDesign, Feather, FontAwesome6 } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [mode, setMode] = useState<"picture" | "video">("picture");
  const cameraRef = useRef<CameraView>(null);
  const [torchOn, setTorchOn] = useState<boolean>(false);
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [zoom, setZoom] = useState(0);

  const { startUpload, finishUpload, isUploading } = useUserData();

  const router = useRouter();

  const toggleTorch = () => {
    if (facing === "front") {
      setFacing("back");
    }
    setTorchOn((prev) => !prev);
  };

  // Handle camera permission
  useEffect(() => {
    (async () => {
      if (!permission) {
        await requestPermission(); // ask only once
        return;
      }

      if (permission.status === "denied" || permission.status === "undetermined") {
        Toast.show({
          type: "error",
          text1: "Camera Permission Needed",
          text2: "Please enable camera access in your phone settings to use this feature.",
          visibilityTime: 2000,
        });
        router.push("/home");
      }
    })();
  }, [permission, requestPermission, router]);

  // Handle location permission
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status === "granted") {
        try {
          const { coords } = await Location.getCurrentPositionAsync({});
          const addresses = await Location.reverseGeocodeAsync(coords);

          if (addresses.length > 0) {
            const addr = addresses[0];
            const readable =
              addr.city ||
              addr.district ||
              addr.subregion ||
              addr.region ||
              addr.name ||
              addr.street ||
              "Unknown";

            const full = `${readable}, ${addr.country || ""}`;
            setLocation(full);
          }
        } catch (err) {
          console.error("Error fetching location:", err);
        }
      } else {
        Toast.show({
          type: "error",
          text1: "Location Permission Needed",
          text2: "Please enable location access in your phone settings for better accuracy.",
          visibilityTime: 2000,
        });
      }
    })();
  }, []);

  if (!permission || permission.status !== "granted") {
    return null;
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setPreviewUri(photo.uri);
    }
  };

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
        visibilityTime: 2000,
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
    } catch (err: any) {
      console.log("⚠️ Upload Error:", err);

      if (err.response) {
        // Backend responded with error
        const errorData = err.response.data;
        console.log(" Backend upload error:", errorData);

        const message =
          errorData?.detail || errorData?.error || `Upload failed (Error ${err.response.status})`;

        Toast.show({
          type: "error",
          text1: message,
          visibilityTime: 2000,
        });
      } else if (err.request) {
        // Request sent, no response received
        console.log(" No response from server during upload:", err.request);

        Toast.show({
          type: "error",
          text1: "No Internet Connection",
          text2: "Please check your connection and try again.",
          visibilityTime: 2000,
        });
      } else {
        // Something else (Axios config / client issue)
        console.log("Upload setup error:", err.message);

        Toast.show({
          type: "error",
          text1: err.message || "Upload failed",
          visibilityTime: 2000,
        });
      }
    } finally {
      finishUpload();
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
          <Image
            source={{ uri: previewUri }}
            style={{ flex: 1, resizeMode: "contain", position: "relative" }}
            className={` ${isUploading ? "opacity-50" : ""}`}
          />

          {isUploading && (
            <View className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
              <ActivityIndicator size="large" color="white" />
              <Text className="text-[#fff] text-[16px] mt-2 ml-4 mb-20">
                Please wait while we are fetching the details....
              </Text>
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
      ) : (
        // ---------- CAMERA SCREEN ----------
        <>
          <CameraView
            style={{ flex: 1 }}
            ref={cameraRef}
            facing={facing}
            enableTorch={torchOn}
            autofocus="on"
            zoom={zoom}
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
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={1}
            value={zoom}
            onValueChange={(val: any) => setZoom(val)}
            minimumTrackTintColor="#FFD700"
            maximumTrackTintColor="#888888"
            thumbTintColor="#FFFFFF"
          />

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
  slider: {
    position: "absolute",
    bottom: 170,
    width: "50%",
    alignSelf: "center",
  },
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
