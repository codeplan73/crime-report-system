import Header from "@/components/home/Header";
import HelpInfo from "@/components/home/HelpInfo";
import ReportCrimeBtn from "@/components/home/ReportCrimeBtn";

import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomePage = () => {
  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Header />

        <View className="bg-white rounded-2xl p-6 items-center ">
          <Text className="text-3xl font-bold text-gray-900">Welcome!</Text>
          <Text className="text-sm text-gray-600 text-center mt-2 leading-5">
            Provide details about a cybercrime to start your case file. The
            process is secure and confidential.
          </Text>

          <ReportCrimeBtn
            handlePress={() => console.log("Report a crime pressed")}
          />
        </View>

        <View className="bg-white rounded-2xl p-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Latest Report Activity
          </Text>
          <Text className="text-sm text-gray-500 text-center bg-[#E1E2E7] p-4 rounded-lg leading-5">
            {` Once you submit your first report, you'll be able to see a summary`}
            and track its status from this dashboard.
          </Text>
        </View>

        {/* Help Section */}
        <HelpInfo />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomePage;
