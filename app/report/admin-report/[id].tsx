import LoadingScreen from "@/components/LoadingScreen";
import StatusBadge from "@/components/StatusBadge";
import { useReportDetails } from "@/hooks/reports/useReport";
import { formatArrayValue } from "@/util/formattedArrayValues";
import { Ionicons } from "@expo/vector-icons";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import AISummary from "../_components/AISummary";
import Evidence from "../_components/Evidence";
import ReportDetails from "../_components/ReportDetails";
import TextWrapper from "../_components/TextWrapper";

// ---- Main Screen with Tabs ----
const Tab = createMaterialTopTabNavigator();

const ReportScreen = () => {
  const { id } = useLocalSearchParams() as { id: string };
  const router = useRouter();
  const reportId = parseInt(id);

  const { data: report, error, isLoading } = useReportDetails(reportId);

  if (isLoading) return <LoadingScreen />;
  if (error) return <Text>❌ Failed to fetch report</Text>;
  if (!report) return <Text>❌ Report not found</Text>;

  return (
    <View className="flex-1 bg-[#FAF9FC]">
      <Stack.Screen
        options={{
          headerShown: true,
          title: `Report #${report.case_number}`,
          headerStyle: { backgroundColor: "#FAF9FC" },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back-sharp" size={24} color="#001C3B" />
            </TouchableOpacity>
          ),
        }}
      />

      <View className="px-4 py-6 gap-4">
        <View className="flex-row justify-between">
          <TextWrapper
            label="Incident Type"
            value={formatArrayValue(report.incident_type)}
          />
          <StatusBadge status={report.status} />
        </View>
        <View className="flex-row justify-between">
          <TextWrapper label="Reporter Name" value={report.reporter_name} />
          <TextWrapper
            label="Date Submitted"
            value={`${report.date} ${report.time}`}
          />
        </View>
      </View>

      {/* Top Tab Navigator */}
      <Tab.Navigator
        screenOptions={{
          tabBarLabelStyle: { fontSize: 12, fontWeight: "bold" },
          tabBarIndicatorStyle: { backgroundColor: "#001C3B" },
          tabBarStyle: { backgroundColor: "#fff" },
        }}
      >
        <Tab.Screen name="Report-Instance">
          {() => <ReportDetails report={report} />}
        </Tab.Screen>
        <Tab.Screen name="Evidence">
          {() => <Evidence report={report} />}
        </Tab.Screen>
        <Tab.Screen name="AI-Summary" component={AISummary} />
      </Tab.Navigator>
    </View>
  );
};

export default ReportScreen;
