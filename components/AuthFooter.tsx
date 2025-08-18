import { icons } from "@/constants/icon";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const AuthFooter = () => {
  return (
    <View className="mt-5">
      <TouchableOpacity className="bg-[#D5E3FF] p-[16px] rounded-[16px] flex-row items-center justify-center gap-2">
        {/* <MaterialCommunityIcons name="google" size={22} color="#001C3B" /> */}
        <Image
          source={icons.google}
          className="h-[24px] w-[24px]"
          resizeMode="contain"
        />

        <Text className="font-semibold text-[14px] text-slate-950">
          Create Account With Google
        </Text>
      </TouchableOpacity>

      <View className="flex flex-row items-center justify-center space-x-4 gap-4 mt-5">
        <TouchableOpacity className="mr-2">
          <Text className="text-blue-900 text-md underline">Terms of Use</Text>
        </TouchableOpacity>

        <TouchableOpacity className="ml-2">
          <Text className="text-blue-900 text-md underline">
            Privacy Policy
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AuthFooter;
