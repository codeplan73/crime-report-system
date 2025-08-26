import React from "react";
import { Text, View } from "react-native";

const TextWrapper = ({ label, value }: { label?: string; value: string }) => {
  return (
    <View className="mb-4">
      <Text className="font-semibold text-lg text-slate-800">{label}</Text>
      <Text className="text-slate-600 text-lg">{value}</Text>
    </View>
  );
};

export default TextWrapper;
