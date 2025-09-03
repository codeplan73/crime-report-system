import React from "react";
import { Text, TouchableOpacity } from "react-native";

const ReportCrimeBtn = ({
  handlePress,
  title,
}: {
  handlePress: () => void;
  title: string;
}) => {
  return (
    <TouchableOpacity
      onPress={handlePress}
      className="bg-slate-800 rounded-xl px-6 py-3 mt-5  max-w-max"
    >
      <Text className="text-white text-center text-base font-semibold">
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default ReportCrimeBtn;
