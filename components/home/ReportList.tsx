import React from "react";
import { View } from "react-native";
import ReportItem from "../ReportItem";

const ReportList = () => {
  return (
    <View className="gap-4">
      <ReportItem
        onPress={() => {}}
        reportId="Report #1234"
        type="Ransomware"
        status=" Submitted"
        date="10/09/2025"
        className="bg-orange-100 text-orange-900"
      />
      <ReportItem
        onPress={() => {}}
        reportId="Report #1234"
        type="Cyberbullying"
        status=" In Review"
        date="10/09/2025"
        className="bg-purple-100 text-purple-900"
      />
    </View>
  );
};

export default ReportList;
