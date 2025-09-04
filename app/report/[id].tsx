import Button from "@/components/Button";
import LoadingScreen from "@/components/LoadingScreen";
import StatusBadge from "@/components/StatusBadge";
import TimelineItem from "@/components/Timeline";
import { useReportDetails } from "@/hooks/reports/useReport";
import { formatArrayValue } from "@/util/formattedArrayValues";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import TextWrapper from "./_components/TextWrapper";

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
          headerStyle: { backgroundColor: "#FAF9FC" },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back-sharp" size={24} color="#001C3B" />
            </TouchableOpacity>
          ),
        }}
      />

      <View className="px-6 py-4 gap-6 justify-between flex-1 mb-10">
        <ScrollView className="gap-8" showsVerticalScrollIndicator={false}>
          <View className="gap-6">
            {/* Report details */}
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
            </View>

            <Image
              source={{ uri: report.evidence_file }}
              style={{
                width: "100%",
                height: 200, // fixed numeric height
                borderRadius: 16,
              }}
              resizeMode="cover" // makes it behave like object-cover
            />

            {/* Timeline section */}
            <View className="mt-6">
              {report.report_timeline &&
                report.report_timeline.length > 0 &&
                report.report_timeline.map((item, index) => (
                  <TimelineItem
                    key={item.id}
                    title={item.status}
                    date={new Date(item.created_at).toLocaleDateString()}
                    isLast={index === report.report_timeline.length - 1}
                  />
                ))}
            </View>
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
