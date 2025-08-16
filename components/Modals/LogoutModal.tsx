// components/LogoutModal.js
import { logoutProp } from "@/interfaces/interfaces";
import React from "react";
import { ActivityIndicator, Modal, Text, TouchableOpacity, View } from "react-native";

const LogoutModal = ({ visible, onCancel, onConfirm, isLoading }: logoutProp) => {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onCancel}>
      <View className="flex-1 justify-center items-center bg-black/30">
        <View className="w-[85%] bg-white rounded-[6px] px-[18px] py-[28px] shadow-lg">
          <Text className="text-[20px] font-normal text-[#181D27] mb-[9px] leading-[22px]">Log Out</Text>
          <Text className="text-[#ABABAB] text-[16px] font-normal mb-[24px] leading-[22px]">
            Are you sure you want to logout?
          </Text>
          <View className="flex-row justify-between gap-[10px]">
            <TouchableOpacity
              className="flex-1 border border-[#EBEBEB] rounded-[12px] py-[8px] px-[16px] items-center justify-center"
              onPress={onCancel}
            >
              <Text className="text-[#000] font-medium text-[16px]">Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1 bg-[#E53935] rounded-[12px] py-[8px] px-[16px] items-center"
              onPress={onConfirm}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text className="text-white font-medium">Logout</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default LogoutModal;
