import Header from "@/components/home/Header";
import LoadingScreen from "@/components/LoadingScreen";
import { images } from "@/constants/image";
import { useGetProfiles } from "@/hooks/useUsers";
import cn from "clsx";
import React, { useState } from "react";
import { FlatList, Image, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const UsersPage = () => {
  const [isFocused, setIsFocused] = useState(false);
  const { data, isLoading, error } = useGetProfiles();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-red-500 font-semibold text-lg">
          ❌ Failed to fetch users
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <FlatList
        data={data}
        keyExtractor={(item, index) => item.id?.toString() ?? index.toString()}
        renderItem={({ item }) => (
          <View className="bg-white p-4 rounded-2xl shadow-sm flex-row items-center justify-between">
            {/* Avatar + Name */}
            <View className="flex-row items-center gap-4">
              {item.avatar_url ? (
                <Image
                  source={{ uri: item.avatar_url }}
                  style={{
                    width: 55,
                    height: 55,
                    borderRadius: 100,
                  }}
                  resizeMode="cover"
                />
              ) : (
                <Image
                  source={images.user}
                  className="h-[55px] w-[55px] rounded-full"
                />
              )}
              <View>
                <Text className="text-lg font-semibold text-gray-900">
                  {`${item.first_name} ${item.last_name}`}
                </Text>
                <Text className="text-sm text-gray-500">
                  {item.email || "No email"}
                </Text>
              </View>
            </View>

            {/* Status */}
            <View
              className={`px-3 py-1 rounded-full ${
                item.status === "active" ? "bg-green-100" : "bg-gray-200"
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  item.status === "active" ? "text-green-700" : "text-gray-500"
                }`}
              >
                {item.status === "active" ? "Active" : "Inactive"}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={{
          paddingBottom: 100,
          paddingHorizontal: 16,
          gap: 12,
        }}
        ListHeaderComponentStyle={{
          paddingHorizontal: 16,
        }}
        ListHeaderComponent={() => (
          <View>
            <Header title="Users" />
            <View>
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                placeholder=""
                placeholderTextColor="#888"
                className={cn(
                  "input w-full",
                  isFocused ? "border-primary" : "border-gray-300"
                )}
              />
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default UsersPage;
