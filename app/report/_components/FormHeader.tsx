import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const FormHeader = ({ step }: { step: number }) => {
  const router = useRouter();
  return (
    <View className="px-4 pb-2 mb-2 border-b border-slate-200">
      <View className="flex flex-row items-center justify-between gap-2 mb-2">
        <TouchableOpacity onPress={() => router.back()} className="">
          <Ionicons name="arrow-back-sharp" size={24} color="#001C3B" />
        </TouchableOpacity>
        <Text className="text-2xl font-normal text-slate-800">
          New Crime Report
        </Text>
        <TouchableOpacity onPress={() => router.back()} className="">
          <Ionicons name="home-outline" size={24} color="#001C3B" />
        </TouchableOpacity>
      </View>
      <Text className="text-sm text-slate-500">Step {step} of 4</Text>
      <Text className="text-xs text-slate-500">
        Only provide information you know to be accurate
      </Text>
    </View>
  );
};

export default FormHeader;
