import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const ReportDetailsScreen = () => {
  const { id } = useLocalSearchParams() as { id: string };
  const router = useRouter();
  return (
    <View className="flex-1 bg-[#FAF9FC]">
      <Stack.Screen
        options={{
          headerShown: true,
          title: `Report #${id}/12345`,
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

      <View className="px-6 py-4">
        {/* <Text>Report # {id}</Text> */}
        <View className="flex-row justify-between">
          <View className="gap-4">
            <Text>Incident Type</Text>
            <Text>Cyberbullying</Text>
          </View>
          <Text>In review</Text>
        </View>
      </View>
    </View>
  );
};

export default ReportDetailsScreen;
