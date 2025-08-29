import Button from "@/components/Button";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HelpPage = () => {
  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <ScrollView className="flex-1 mb-16">
        <View className="px-5 mb-4 gap-5">
          <Text className="text-2xl font-normal mb-2">Help</Text>

          <View className="flex-row items-start justify-between border border-red-800 bg-red-50 p-4 rounded-xl">
            <View className="flex-1 pr-4 px-3 py-3">
              <Text className="text-red-800 text-lg font-semibold mb-2">
                In Immediate Danger?
              </Text>
              <Text className="text-red-800 text-md">
                If you are in immediate danger or this is an emergency, please
                do not use this app. Contact your local authorities now.
              </Text>
            </View>

            <Button
              onPress={() => {}}
              title="Call 112"
              textStyle="text-md font-semibold"
              className="bg-red-800 text-white px-4 py-3 rounded-lg"
            />
          </View>

          <View className="gap-4 bg-[#C7E7FF29] p-4 rounded-xl">
            <Text className="text-xl font-normal ">How to Use This App</Text>
            <InfoWraper
              title="How to File an Effective Report"
              value="A guide with tips on what information to include to make your
                report as helpful as possible for investigators."
            />
            <InfoWraper
              title="Understanding Your Report Status"
              value={`Learn what each status tag ("Pending," "In Review," etc.) means.`}
            />
            <InfoWraper
              title="Is My Information Secure?"
              value="Read about the security measures we take to protect your data."
            />
          </View>

          <View className="gap-4 bg-[#E1E2E7] p-4 rounded-xl">
            <Text className="text-xl font-normal">Contact Us</Text>
            <Text className="text-sm font-light">
              For App-Related Technical Support:
            </Text>
            <Text className="text-sm font-light border border-slate-400 rounded-xl p-4">
              support@cybercrimeapp.gov
            </Text>
            <Text className="text-sm font-light">
              Official Cyber Crime Division:
            </Text>
            <Text className="text-sm font-light border border-slate-400 rounded-xl p-4">
              Tanku Division, Okolhoms
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HelpPage;

const InfoWraper = ({ title, value }: { title: string; value: string }) => {
  return (
    <View className="bg-[#F0EDED] p-4 rounded-xl gap-2">
      <Text className="text-lg font-semibold ">{title}</Text>
      <Text className="text-md font-light">{value}</Text>
    </View>
  );
};
