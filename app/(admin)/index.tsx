// import { useRouter } from "expo-router";
// import React from "react";
// import { FlatList, Text, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// import Header from "@/components/home/Header";
// import LoadingScreen from "@/components/LoadingScreen";
// import ReportItem from "@/components/ReportItem";
// import { useGetReports } from "@/hooks/reports/useReport";

// const HomePage = () => {
//   const router = useRouter();
//   const { data: reports, error, isLoading } = useGetReports();

//   const totalReports = reports?.length;
//   const pendingReports = reports?.filter(
//     (item) => item.status === "Pending"
//   ).length;
//   const resolvedReports = reports?.filter(
//     (item) => item.status === "Resolved"
//   ).length;
//   const inProgressReports = reports?.filter(
//     (item) => item.status === "In Progress"
//   ).length;

//   const reportSummary = reports?.slice(0, 4);

//   if (isLoading) {
//     return <LoadingScreen />;
//   }

//   if (error) {
//     return (
//       <View className="flex-1 items-center justify-center">
//         <Text>❌ Failed to fetch reports</Text>
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView className="flex-1 bg-[#FAF9FC]">
//       <FlatList
//         data={reportSummary}
//         keyExtractor={(item) => item.case_number.toString()}
//         renderItem={({ item }) => (
//           <ReportItem
//             onPress={() => router.push(`/report/${item.id}`)}
//             reportId={item.case_number}
//             type={(item.incident_type ?? item.incidentTypes) as any}
//             status={item.status}
//             date={item.date}
//             className="bg-slate-100 shadow-sm"
//           />
//         )}
//         ListHeaderComponent={
//           <View style={{ gap: 16 }}>
//             <Header title="Dashboard Admin" action={true} />

//             <View className="bg-white rounded-2xl py-6 items-center ">
//               <Text className="text-3xl font-bold text-gray-900">
//                 {totalReports !== 0 ? "Welcome Back" : "Welcome"}
//               </Text>

//               <View className="flex-row flex-wrap justify-between w-full mt-6">
//                 {[
//                   { value: totalReports, label: "Total Numbers" },
//                   { value: pendingReports, label: "Pending Cases" },
//                   { value: resolvedReports, label: "Resolved Cases" },
//                   { value: inProgressReports, label: "In Progress" },
//                 ].map((item, index) => (
//                   <View
//                     key={index}
//                     className="bg-[#457B9D29] w-[48%] items-center py-6 px-2 rounded-2xl mb-4"
//                   >
//                     <Text className="text-[40px] font-bold text-gray-900">
//                       {item.value}
//                     </Text>
//                     <Text className="text-[13px] font-semibold text-gray-900 mt-2 text-center">
//                       {item.label}
//                     </Text>
//                   </View>
//                 ))}
//               </View>
//             </View>
//           </View>
//         }
//         contentContainerStyle={{ paddingBottom: 10, paddingHorizontal: 20 }}
//       />
//     </SafeAreaView>
//   );
// };

// export default HomePage;

import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/home/Header";
import LoadingScreen from "@/components/LoadingScreen";
import ReportItem from "@/components/ReportItem";
import { useGetReports } from "@/hooks/reports/useReport";

const HomePage = () => {
  const router = useRouter();
  const { data: reports, error, isLoading } = useGetReports();

  const totalReports = reports?.length ?? 0;
  const pendingReportsList =
    reports?.filter((item) => item.status === "Pending") ?? [];
  const resolvedReports =
    reports?.filter((item) => item.status === "Resolved").length ?? 0;
  const inProgressReports =
    reports?.filter((item) => item.status === "In Progress").length ?? 0;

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
        data={reports}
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
          <View style={{ gap: 24 }}>
            {/* HEADER */}
            <Header title="Dashboard Admin" action={true} />

            {/* SUMMARY BOXES */}
            <View className="bg-white rounded-2xl py-6 items-center">
              <Text className="text-3xl font-bold text-gray-900">
                {totalReports !== 0 ? "Welcome Back" : "Welcome"}
              </Text>

              <View className="flex-row flex-wrap justify-between w-full mt-6">
                {[
                  { value: totalReports, label: "Total Numbers" },
                  { value: pendingReportsList.length, label: "Pending Cases" },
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
            </View>

            {/* PENDING REPORTS */}
            {pendingReportsList.length > 0 && (
              <View>
                <Text className="text-xl font-bold text-gray-900 mb-2">
                  New Reports
                </Text>
                {pendingReportsList.map((item) => (
                  <ReportItem
                    key={item.id}
                    onPress={() => router.push(`/report/${item.id}`)}
                    reportId={item.case_number}
                    type={(item.incident_type ?? item.incidentTypes) as any}
                    status={item.status}
                    date={item.date}
                    className="bg-yellow-50 shadow-sm mb-2"
                  />
                ))}
              </View>
            )}

            {/* ALL REPORTS HEADING */}
            <Text className="text-xl font-bold text-gray-900 mt-6 mb-2">
              All Reports
            </Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 60, paddingHorizontal: 20 }}
      />
    </SafeAreaView>
  );
};

export default HomePage;
