import ReportItem from "@/components/home/ReportItem";
import LoadingScreen from "@/components/LoadingScreen";
import { ReportProps } from "@/type";
import React, { useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { SafeAreaView } from "react-native-safe-area-context";
import { useReportList } from "../api/reports";

const normalize = (s?: string) =>
  (s ?? "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

const Report = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownValue, setDropdownValue] = useState<string>("all");
  const [dropdownItems, setDropdownItems] = useState([
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Action Required", value: "action_required" },
    { label: "In Review", value: "in_review" },
    { label: "In Progress", value: "in_progress" },
    { label: "Resolved", value: "resolved" },
    { label: "Draft", value: "draft" },
  ]);

  const { data: reports, error, isLoading } = useReportList();

  // Filter reports by dropdown selection (normalized)
  const filteredReports = useMemo(() => {
    if (!reports) return [];
    if (dropdownValue === "all") return reports;
    return reports.filter(
      (report: ReportProps) =>
        normalize(report.status) === normalize(dropdownValue)
    );
  }, [reports, dropdownValue]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>❌ Failed to fetch reports</Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      {/* Header with dropdown outside of FlatList */}
      <View className="px-5 mb-4" style={{ zIndex: 1000, elevation: 1000 }}>
        <Text className="text-2xl font-normal mb-2">My Reports</Text>
        <View
          className="flex flex-row items-end justify-end"
          style={{ zIndex: 1000, elevation: 1000 }}
        >
          <DropDownPicker
            open={dropdownOpen}
            value={dropdownValue}
            items={dropdownItems}
            setOpen={setDropdownOpen}
            setValue={setDropdownValue}
            setItems={setDropdownItems}
            listMode="SCROLLVIEW"
            style={{
              borderColor: "#D1D5DB",
              width: 200,
              alignSelf: "flex-end",
            }}
            dropDownContainerStyle={{
              borderColor: "#D1D5DB",
              width: 200,
              alignSelf: "flex-end",
              zIndex: 1000,
              elevation: 1000,
            }}
            // Additional props to ensure proper rendering
            zIndex={1000}
            zIndexInverse={1000}
          />
        </View>
      </View>

      {/* FlatList with reports */}
      <FlatList
        data={filteredReports}
        keyExtractor={(item) => item.case_number.toString()}
        renderItem={({ item }) => (
          <ReportItem
            onPress={() => {}}
            reportId={item.case_number}
            type={(item.incident_type ?? item.incidentTypes) as any}
            status={item.status}
            date={item.date}
            className="bg-slate-100 shadow-sm"
          />
        )}
        contentContainerClassName="pb-28 px-5"
        // Remove nestedScrollEnabled if not needed
        nestedScrollEnabled={false}
      />
    </SafeAreaView>
  );
};

export default Report;
