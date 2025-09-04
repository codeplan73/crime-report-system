import LoadingScreen from "@/components/LoadingScreen";
import ReportItem from "@/components/ReportItem";
import { useGetUserReports } from "@/hooks/reports/useReport";
import { ReportProps } from "@/type";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { SafeAreaView } from "react-native-safe-area-context";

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

  const { data: reports, error, isLoading } = useGetUserReports();

  const router = useRouter();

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
    // <SafeAreaView className="flex-1 bg-[#FAF9FC] relative">
    //   <View className="px-5 mb-4" style={{ zIndex: 1000, elevation: 1000 }}>
    //     <Text className="text-2xl font-normal mb-2">My Reports</Text>
    //     <View
    //       className="flex flex-row items-end justify-end"
    //       style={{ zIndex: 1000, elevation: 1000 }}
    //     >
    //       <DropDownPicker
    //         open={dropdownOpen}
    //         value={dropdownValue}
    //         items={dropdownItems}
    //         setOpen={setDropdownOpen}
    //         setValue={setDropdownValue}
    //         setItems={setDropdownItems}
    //         listMode="SCROLLVIEW"
    //         style={{
    //           borderColor: "#D1D5DB",
    //           width: 200,
    //           alignSelf: "flex-end",
    //         }}
    //         dropDownContainerStyle={{
    //           borderColor: "#D1D5DB",
    //           width: 200,
    //           alignSelf: "flex-end",
    //           zIndex: 1000,
    //           elevation: 1000,
    //         }}
    //         maxHeight={350}
    //         zIndex={1000}
    //         zIndexInverse={1000}
    //       />
    //     </View>
    //   </View>

    //   {/* <TouchableOpacity
    //     onPress={() => {}}
    //     className="bg-slate-950 w-16 h-16 rounded-full items-center justify-center shadow-md absolute bottom-32 right-4"
    //     style={{ elevation: 5 }}
    //   >
    //     <FontAwesome name="plus" size={32} color="#fff" />
    //   </TouchableOpacity> */}

    //   <Pressable
    //     onPress={() => console.log("Start chat")}
    //     className="bg-slate-950 w-16 h-16 rounded-full items-center justify-center shadow-md absolute bottom-32 right-4"
    //     style={({ pressed }) => [
    //       { elevation: 5 },
    //       pressed && { opacity: 0.7, transform: [{ scale: 0.95 }] }, // visual feedback
    //     ]}
    //   >
    //     <FontAwesome name="plus" size={32} color="#fff" />
    //   </Pressable>

    //   {/* FlatList with reports */}
    //   <FlatList
    //     data={filteredReports}
    //     keyExtractor={(item) => item.case_number.toString()}
    //     renderItem={({ item }) => (
    //       <ReportItem
    //         onPress={() => router.push(`/report/${item.id}`)}
    //         reportId={item.case_number}
    //         type={(item.incident_type ?? item.incidentTypes) as any}
    //         status={item.status}
    //         date={item.date}
    //         className="bg-slate-100 shadow-sm"
    //       />
    //     )}
    //     contentContainerClassName="pb-28 px-5"
    //     nestedScrollEnabled={false}
    //   />
    // </SafeAreaView>

    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      {/* Header */}
      <View className="px-5 mb-4" style={{ zIndex: 1000, elevation: 1000 }}>
        <Text className="text-2xl font-normal mb-2">My Reports</Text>
        <View
          className="flex-row items-end justify-end"
          style={{ zIndex: 1000 }}
        >
          <DropDownPicker
            open={dropdownOpen}
            value={dropdownValue}
            items={dropdownItems}
            setOpen={setDropdownOpen}
            setValue={setDropdownValue}
            setItems={setDropdownItems}
            listMode="SCROLLVIEW"
            style={{ borderColor: "#D1D5DB", width: 200 }}
            dropDownContainerStyle={{ borderColor: "#D1D5DB", width: 200 }}
            maxHeight={350}
            zIndex={1000}
            zIndexInverse={1000}
          />
        </View>
      </View>

      {/* Reports list */}
      <FlatList
        data={filteredReports}
        keyExtractor={(item) => item.case_number.toString()}
        renderItem={({ item }) => (
          <ReportItem
            onPress={() => router.push(`/report/${item.id}`)}
            reportId={item.case_number}
            type={(item.incident_type ?? item.incidentTypes) as any}
            status={item.status}
            date={item.date}
            className="bg-slate-100 shadow-sm"
          />
        )}
        contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 20 }}
      />

      {/* Floating plus button */}
      <View
        style={{
          position: "absolute",
          bottom: 32,
          right: 16,
          zIndex: 9999,
          elevation: 10,
        }}
      >
        <Pressable
          onPress={() => console.log("Start chat")}
          style={({ pressed }) => [
            {
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: "#1e293b", // slate-950
              alignItems: "center",
              justifyContent: "center",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 3,
            },
            pressed && { opacity: 0.7, transform: [{ scale: 0.95 }] },
          ]}
        >
          <FontAwesome name="plus" size={32} color="#fff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Report;
