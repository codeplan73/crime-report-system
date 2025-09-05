import { useUpdateReportStatus } from "@/hooks/reports/useReport";
import { ReportProps } from "@/type";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

const UpdateStatus = ({ report }: { report: ReportProps }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownValue, setDropdownValue] = useState<string | null>(
    report.status ?? null
  );
  const [isLoading, setIsLoading] = useState(false);

  const [dropdownItems, setDropdownItems] = useState([
    { label: "Pending", value: "Pending" },
    { label: "Action Required", value: "Action Required" },
    { label: "In Review", value: "In Review" },
    { label: "In Progress", value: "In Progress" },
    { label: "Resolved", value: "Resolved" },
    { label: "Draft", value: "Draft" },
  ]);

  const router = useRouter();

  const { mutate: updateStatus } = useUpdateReportStatus();

  const handleUpdate = () => {
    if (!dropdownValue) return;
    setIsLoading(true);
    if (report.id === undefined || report.id === null) {
      console.warn("Cannot update status: report id is missing");
      return;
    }
    updateStatus({ id: report.id, status: dropdownValue });
    setIsLoading(false);

    Alert.alert(`Report submitted successfully!`);
    router.push("/(admin)/reports");
  };

  return (
    <View className="p-4 gap-6">
      <Text className="text-2xl font-normal">Update Report Status</Text>

      <View className="items-start gap-4">
        <DropDownPicker<string>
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

        <TouchableOpacity
          onPress={handleUpdate}
          disabled={isLoading}
          className={`px-4 py-2 rounded-lg ${
            isLoading ? "bg-gray-400" : "bg-blue-600"
          }`}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text className="text-white text-xl font-semibold">
              Update Status
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default UpdateStatus;
