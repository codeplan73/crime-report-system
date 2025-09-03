import React from "react";
import { Text, View } from "react-native";

// const TimelineItem = ({
//   title,
//   date,
//   description,
//   isLast = false,
// }: {
//   title: string;
//   date: string;
//   description: string;
//   isLast?: boolean;
// }) => {
//   return (
//     <View className="flex-row">
//       {/* Left side (dot + line) */}
//       <View className="items-center">
//         <View className="w-4 h-4 rounded-full bg-slate-700 mt-1" />
//         {/* Line */}
//         {!isLast && <View className="w-0.5 flex-1 bg-slate-400" />}
//       </View>

//       {/* Right side (content) */}
//       <View className="ml-4 pb-6">
//         <Text className="text-lg font-semibold text-slate-800">{title}</Text>
//         <Text className="text-sm text-slate-500">{date}</Text>
//         <Text className="text-md text-slate-700 mt-1">{description}</Text>
//       </View>
//     </View>
//   );
// };

// export default TimelineItem;

const TimelineItem = ({
  title,
  date,
  isLast = false,
}: {
  title: string;
  date: string;
  isLast?: boolean;
}) => {
  return (
    <View className="flex-row">
      {/* Left: dot + line */}
      <View className="items-center">
        <View className="w-4 h-4 rounded-full bg-slate-700 mt-1" />
        {!isLast && <View className="w-0.5 flex-1 bg-slate-400" />}
      </View>

      {/* Right: content */}
      <View className="ml-4 pb-6">
        <Text className="text-lg font-semibold text-slate-800">{title}</Text>
        <Text className="text-sm text-slate-500">{date}</Text>
      </View>
    </View>
  );
};

export default TimelineItem;
