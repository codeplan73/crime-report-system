import React from "react";
import { Text, View } from "react-native";

interface ReportItemProps {
  type?: string | string[];
  status?: string;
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

const StatusBadge: React.FC<ReportItemProps> = ({ status }) => {
  const key = normalize(status);
  const styles = badgeMap[key] ?? { bg: "bg-gray-100", text: "text-gray-800" };

  return (
    <View className={`self-start rounded-[16px] p-[8px] ${styles.bg}`}>
      <Text className={`text-[12px] font-semibold ${styles.text}`}>
        {status ?? "N/A"}
      </Text>
    </View>
  );
};

export default StatusBadge;
