import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/home/Header";
import HelpInfo from "@/components/home/HelpInfo";
import LoadingScreen from "@/components/LoadingScreen";
import ReportCrimeBtn from "@/components/ReportCrimeBtn";
import ReportItem from "@/components/ReportItem";
import { useGetUserReports } from "@/hooks/reports/useReport";

const HomePage = () => {
  const router = useRouter();
  const { data: reports, error, isLoading } = useGetUserReports();

  const totalReports = reports?.length;
  const pendingReports = reports?.filter(
    (item) => item.status === "Pending"
  ).length;
  const resolvedReports = reports?.filter(
    (item) => item.status === "Resolved"
  ).length;
  const inProgressReports = reports?.filter(
    (item) => item.status === "In Progress"
  ).length;

  const reportSummary = reports?.slice(0, 4);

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
      <FlatList
        data={reportSummary}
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
        ListHeaderComponent={
          <View style={{ gap: 16 }}>
            <Header title="Dashboard" action={true} />

            <View className="bg-white rounded-2xl py-6 items-center ">
              <Text className="text-3xl font-bold text-gray-900">
                {totalReports !== 0 ? "Welcome Back" : "Welcome"}
              </Text>
              {totalReports !== 0 ? (
                <View className="flex-row flex-wrap justify-between w-full mt-6">
                  {[
                    { value: totalReports, label: "Total Numbers" },
                    { value: pendingReports, label: "Pending Cases" },
                    { value: resolvedReports, label: "Resolved Cases" },
                    { value: inProgressReports, label: "In Progress" },
                  ].map((item, index) => (
                    <View
                      key={index}
                      className="bg-[#457B9D29] w-[48%] items-center py-6 px-2 rounded-2xl mb-4"
                    >
                      <Text className="text-[40px] font-bold text-gray-900">
                        {item.value}
                      </Text>
                      <Text className="text-[13px] font-semibold text-gray-900 mt-2 text-center">
                        {item.label}
                      </Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text className="text-sm text-gray-600 text-center mt-2 leading-5">
                  Provide details about a cybercrime to start your case file.
                  The process is secure and confidential.
                </Text>
              )}

              <ReportCrimeBtn
                title="Report a Crime"
                handlePress={() => router.push("/report/new")}
              />
            </View>

            <View className="bg-white rounded-2xl p-6">
              <Text className="text-lg font-semibold text-gray-900 mb-3">
                Latest Report Activity
              </Text>
              {totalReports === 0 && (
                <Text className="text-sm text-gray-500 text-center bg-[#E1E2E7] p-4 rounded-lg leading-5 mb-4">
                  {` Once you submit your first report, you'll be able to see a summary  and track its status from this dashboard.`}
                </Text>
              )}
            </View>
          </View>
        }
        ListFooterComponent={<HelpInfo />}
        contentContainerStyle={{ paddingBottom: 10, paddingHorizontal: 20 }}
      />
    </SafeAreaView>
  );
};

export default HomePage;
