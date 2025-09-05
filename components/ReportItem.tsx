import React from "react";
import type { GestureResponderEvent } from "react-native";
import { Text, TouchableOpacity, View } from "react-native";
import StatusBadge from "./StatusBadge";

interface ReportItemProps {
  reportId: number | string;
  type?: string;
  status?: string;
  date?: string;
  onPress?: (e: GestureResponderEvent) => void;
  // Optional outer container override (kept for backward compat)
  className?: string;
}

const ReportItem: React.FC<ReportItemProps> = ({
  reportId,
  type,
  status,
  date,
  onPress,
  className,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      className={`${className ?? "bg-white"} rounded-2xl p-4 mb-3`}
    >
      <View className="flex-row justify-between items-start">
        <View style={{ flex: 1 }}>
          <Text className="font-bold text-lg">Case #{reportId}</Text>
          <Text className="text-sm text-slate-600">Type: {type}</Text>
          <Text className="text-sm text-slate-600">Date: {date ?? "N/A"}</Text>
        </View>

        <StatusBadge status={status} />
      </View>
    </TouchableOpacity>
  );
};

export default ReportItem;
