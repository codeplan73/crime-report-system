import LoadingScreen from "@/components/LoadingScreen";
import StatusBadge from "@/components/StatusBadge";
import { images } from "@/constants/image";
import { useReportDetails } from "@/hooks/reports/useReport";
import { formatArrayValue } from "@/util/formattedArrayValues";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import TextWrapper from "../_components/TextWrapper";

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
        <ScrollView className="gap-8" showsVerticalScrollIndicator={false}>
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

            <View>
              <Text className="text-lg font-semibold">Evidence</Text>
              {report.evidence_file ? (
                <Image
                  source={{ uri: report.evidence_file }}
                  style={{
                    width: "100%",
                    height: 400, // fixed numeric height
                    borderRadius: 16,
                  }}
                  resizeMode="cover" // makes it behave like object-cover
                />
              ) : (
                <Image
                  source={images.defaultCaseFile} // fallback
                  style={{
                    width: "100%",
                    height: 200,
                    borderRadius: 16,
                  }}
                  resizeMode="contain"
                />
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: "auto",
    borderRadius: 16,
  },
});

export default ReportDetailsScreen;
