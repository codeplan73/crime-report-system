import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/home/Header";
import HelpInfo from "@/components/home/HelpInfo";
import ReportCrimeBtn from "@/components/home/ReportCrimeBtn";
import ReportList from "@/components/home/ReportList";

const HomePage = () => {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Header title="Dashboard" action={true} />

        <View className="bg-white rounded-2xl py-6 px-2 items-center ">
          <Text className="text-3xl font-bold text-gray-900">
            Welcome Back!
          </Text>
          <View className="flex-row flex-wrap justify-between w-full mt-6">
            {[
              { value: "2", label: "Total Numbers" },
              { value: "5", label: "Pending Cases" },
              { value: "3", label: "Resolved Cases" },
              { value: "1", label: "In Progress" },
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

          <Text className="text-sm text-gray-600 text-center mt-2 leading-5">
            Provide details about a cybercrime to start your case file. The
            process is secure and confidential.
          </Text>

          <ReportCrimeBtn
            title="Report a Crime"
            handlePress={() => router.push("/report/new")}
          />
        </View>

        <View className="bg-white rounded-2xl p-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Latest Report Activity
          </Text>
          <Text className="text-sm text-gray-500 text-center bg-[#E1E2E7] p-4 rounded-lg leading-5 mb-4">
            {` Once you submit your first report, you'll be able to see a summary`}
            and track its status from this dashboard.
          </Text>

          <ReportList />
        </View>

        {/* Help Section */}
        <HelpInfo />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomePage;
