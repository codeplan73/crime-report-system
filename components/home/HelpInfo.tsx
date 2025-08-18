import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

const HelpInfo = () => {
  return (
    <View className="bg-white rounded-2xl p-6 mb-16">
      <Text className="text-lg font-semibold text-gray-900 mb-4">
        Need help understanding the process?
      </Text>

      <View className="flex-row items-start mb-4">
        <FontAwesome
          name="long-arrow-right"
          size={16}
          color="#1D4ED8"
          style={{ marginTop: 4 }}
        />
        <Text className="ml-3 text-sm text-gray-700 leading-5 flex-1">
          Fill out the secure form with all the details and evidence you have.
        </Text>
      </View>

      <View className="flex-row items-start mb-4">
        <FontAwesome
          name="long-arrow-right"
          size={16}
          color="#1D4ED8"
          style={{ marginTop: 4 }}
        />
        <Text className="ml-3 text-sm text-gray-700 leading-5 flex-1">
          {`Our team will review your submission and you'll be notified of its`}
          status.
        </Text>
      </View>

      <View className="flex-row items-start">
        <FontAwesome
          name="long-arrow-right"
          size={16}
          color="#1D4ED8"
          style={{ marginTop: 4 }}
        />
        <Text className="ml-3 text-sm text-gray-700 leading-5 flex-1">
          You can track all updates and communications about your case right
          here in your dashboard.
        </Text>
      </View>
    </View>
  );
};

export default HelpInfo;
