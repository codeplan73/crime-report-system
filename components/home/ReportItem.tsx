import React from "react";
import { Text, View } from "react-native";

const ReportItem = ({
  reportId,
  type,
  status,
  date,
  className,
}: {
  reportId: string;
  type: string;
  status: string;
  date: string;
  className: string;
}) => {
  return (
    <View className="flex-row items-center justify-between bg-[#8ECAE629] p-4 rounded-[24px]">
      <Text className="text-[16px] font-semibold">{reportId}</Text>
      <Text className="text-[16px] text-slate-600">{type}</Text>
      <View className="items-start gap-2">
        <Text
          className={` rounded-full p-2 text-xs font-semibold ${className}`}
        >
          {status}
        </Text>
        <Text className="text-sm text-slate-700">{date}</Text>
      </View>
    </View>
  );
};

export default ReportItem;
