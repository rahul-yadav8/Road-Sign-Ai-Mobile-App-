import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [takePhotoFunc, setTakePhotoFunc] = useState<(() => Promise<any>) | null>(null);
  const router = useRouter();

  if (!permission) return <Text>Loading permissions...</Text>;

  if (!permission.granted) {
    return (
      <View>
        <Text>No access to camera</Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleTakePhoto = async () => {
    if (takePhotoFunc) {
      try {
        const photo = await takePhotoFunc();
        console.log("✅ Photo taken:", photo.uri);
        setPhotoUri(photo.uri);
      } catch (error) {
        console.error("❌ Error taking photo:", error);
      }
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        facing="back"
        photo
        onViewReady={(api) => {
          setTakePhotoFunc(() => api.takePhoto);
        }}
      />

      <TouchableOpacity onPress={handleTakePhoto} style={styles.captureButton}>
        <Text style={styles.captureText}>📸 Take Picture</Text>
      </TouchableOpacity>

      {photoUri && <Image source={{ uri: photoUri }} style={styles.previewImage} />}

      <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
        <Text style={styles.closeText}>✖ Close</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  captureButton: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    backgroundColor: "#2196F3",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  captureText: {
    color: "#fff",
    fontSize: 16,
  },
  previewImage: {
    position: "absolute",
    bottom: 100,
    alignSelf: "center",
    width: 100,
    height: 100,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#fff",
  },
  closeButton: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  closeText: {
    color: "#000",
    fontSize: 14,
  },
});
