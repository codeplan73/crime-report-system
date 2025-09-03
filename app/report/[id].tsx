import Button from "@/components/Button";
import LoadingScreen from "@/components/LoadingScreen";
import StatusBadge from "@/components/StatusBadge";
import TimelineItem from "@/components/Timeline";
import { useReportDetails } from "@/hooks/reports/useReport";
import { formatArrayValue } from "@/util/formattedArrayValues";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const ReportScreen = () => {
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
            <View className="gap-2">
              <TextWrapper label="Date Submitted" value={report.date} />
            </View>
          </View>

          <View className="mt-6">
            <TimelineItem
              title="Report Submitted"
              date="October 26, 2024"
              description="We have successfully received your report and assigned a Report ID."
            />
            <TimelineItem
              title="In Review"
              date="October 28, 2024"
              description="Our team is currently reviewing your submitted details."
            />
            <TimelineItem
              title="Resolved"
              date="November 2, 2024"
              description="The case has been reviewed and marked as resolved."
              isLast
            />
          </View>
        </ScrollView>

        <Button
          onPress={() => router.push(`/report/details/${report.id}`)}
          title="View Report Details"
          className="bg-slate-700 px-4 py-4 rounded-2xl"
          textStyle="text-md font-semibold text-center"
        />
      </View>
    </View>
  );
};

export default ReportScreen;

const TextWrapper = ({ label, value }: { label: string; value: string }) => {
  return (
    <View className="gap1">
      <Text className="text-xl font-semibold text-slate-800">{label}</Text>
      <Text className="text-md text-slate-700 mt-1">{value}</Text>
    </View>
  );
};
