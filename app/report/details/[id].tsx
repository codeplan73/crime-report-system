import LoadingScreen from "@/components/LoadingScreen";
import StatusBadge from "@/components/StatusBadge";
import { useReportDetails } from "@/hooks/reports/useReport";
import { formatArrayValue } from "@/util/formattedArrayValues";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const ReportDetailsScreen = () => {
  const { id } = useLocalSearchParams() as { id: string };
  const router = useRouter();

  const reportId = parseInt(id);
  const { data: report, error, isLoading } = useReportDetails(reportId);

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

  // ✅ Guard against undefined report
  if (!report) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>❌ Report not found</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#FAF9FC]">
      <Stack.Screen
        options={{
          headerShown: true,
          title: `Report #${report.case_number}`,
          headerStyle: {
            backgroundColor: "#FAF9FC",
          },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} className="">
              <Ionicons name="arrow-back-sharp" size={24} color="#001C3B" />
            </TouchableOpacity>
          ),
        }}
      />

      <View className="px-6 py-4 gap-6 justify-between flex-1 mb-10">
        <ScrollView className="gap-8">
          <View className="gap-6">
            <View className="flex-row justify-between">
              <TextWrapper
                label="Incident Type"
                value={formatArrayValue(report.incident_type)}
              />
              <StatusBadge status={report.status} />
            </View>
            <View className="gap-5">
              <TextWrapper
                label="Date & Time of Incident"
                value={`${report.date} ${report.time}`}
              />
              <TextWrapper
                label="Platform(s) involved"
                value={formatArrayValue(report.medium)}
              />
              <TextWrapper label="Description" value={report.description} />
              <TextWrapper label="Suspect" value={report.suspect_username} />
              <TextWrapper label="Suspect Email" value={report.suspect_email} />
              <TextWrapper label="Suspect Email" value={report.suspect_phone} />
              <TextWrapper
                label="Suspect Socials"
                value={report.suspect_socials}
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default ReportDetailsScreen;

const TextWrapper = ({ label, value }: { label: string; value: string }) => {
  return (
    <View className="gap1">
      <Text className="text-xl font-semibold text-slate-800">{label}</Text>
      <Text className="text-lg text-slate-700 mt-1">{value}</Text>
    </View>
  );
};
