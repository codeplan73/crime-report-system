import React from "react";
import type { GestureResponderEvent } from "react-native";
import { Text, TouchableOpacity, View } from "react-native";

interface ReportItemProps {
  reportId: number | string;
  type?: string | string[];
  status?: string;
  date?: string;
  onPress?: (e: GestureResponderEvent) => void;
  // Optional outer container override (kept for backward compat)
  className?: string;
}

const normalize = (s?: string) =>
  (s ?? "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

const badgeMap: Record<string, { bg: string; text: string }> = {
  pending: { bg: "bg-yellow-100", text: "text-yellow-800" },
  action_required: { bg: "bg-red-100", text: "text-red-800" },
  in_review: { bg: "bg-blue-100", text: "text-blue-800" },
  in_progress: { bg: "bg-orange-100", text: "text-orange-800" },
  resolved: { bg: "bg-green-100", text: "text-green-800" },
  draft: { bg: "bg-gray-200", text: "text-gray-600" },
};

const ReportItem: React.FC<ReportItemProps> = ({
  reportId,
  type,
  status,
  date,
  onPress,
  className,
}) => {
  const key = normalize(status);
  const styles = badgeMap[key] ?? { bg: "bg-gray-100", text: "text-gray-800" };
  const typeDisplay = Array.isArray(type)
    ? type.join(", ")
    : String(type ?? "N/A");

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      className={`${className ?? "bg-white"} rounded-2xl p-4 mb-3`}
    >
      <View className="flex-row justify-between items-start">
        <View style={{ flex: 1 }}>
          <Text className="font-bold text-lg">Case #{reportId}</Text>
          <Text className="text-sm text-slate-600">Type: {typeDisplay}</Text>
          <Text className="text-sm text-slate-600">Date: {date ?? "N/A"}</Text>
        </View>

        {/* Status badge */}
        <View className={`self-start rounded-full px-3 py-1 ${styles.bg}`}>
          <Text className={`text-xs font-semibold ${styles.text}`}>
            {status ?? "N/A"}
          </Text>
        </View>
      </View>

      {/* Description / extra space if you want */}
      {/* <Text className="mt-3 text-slate-700">{shortDescription}</Text> */}
    </TouchableOpacity>
  );
};

export default ReportItem;
