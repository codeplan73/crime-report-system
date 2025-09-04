import React from "react";
import { Text, View } from "react-native";

const TextWrapper = ({ label, value }: { label: string; value: string }) => {
  return (
    <View className="gap-[1px]">
      <Text className="text-xl font-semibold text-slate-800">{label}</Text>
      <Text className="text-md text-slate-700 mt-1">{value}</Text>
    </View>
  );
};

export default TextWrapper;
