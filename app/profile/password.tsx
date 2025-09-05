import Header from "@/components/home/Header";
import { images } from "@/constants/image";
import { useAuth } from "@/providers/AuthProvider";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ChangePassword = () => {
  const router = useRouter();
  const { profile } = useAuth();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [avatar, setAvatar] = useState(profile?.avatar_url || images.user);

  // Save Handler
  const handleSave = () => {
    // TODO: Call Supabase/Backend API to update profile
    Alert.alert("Profile Saved", "Your profile has been updated.");
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Change Password",
          headerStyle: { backgroundColor: "#FAF9FC" }, // no shadow
          headerShadowVisible: false, // removes border
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back-sharp" size={24} color="#001C3B" />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity onPress={handleSave}>
              <Text className="text-blue-600 font-semibold text-lg">Save</Text>
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView className="flex-1 mb-16 px-6">
        <Header title="" />

        {/* Avatar Section */}
        <View className="flex items-center gap-2">
          <Image
            source={typeof avatar === "string" ? { uri: avatar } : avatar}
            className="h-[100px] w-[100px] rounded-full"
          />
        </View>

        {/* Editable Fields */}
        <View className="mt-8 gap-4">
          <View>
            <Text className="text-gray-600 mb-1">Old Password</Text>
            <TextInput
              value={oldPassword}
              onChangeText={setOldPassword}
              secureTextEntry={true}
              placeholder="Enter old password"
              className="bg-white px-4 py-3 rounded-xl border border-gray-200 text-gray-900"
            />
          </View>

          <View>
            <Text className="text-gray-600 mb-1">New Password</Text>
            <TextInput
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry={true}
              placeholder="Enter new password"
              className="bg-white px-4 py-3 rounded-xl border border-gray-200 text-gray-900"
            />
          </View>
          <View>
            <Text className="text-gray-600 mb-1">Confirm Password</Text>
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={true}
              placeholder="Enter password confirmation"
              className="bg-white px-4 py-3 rounded-xl border border-gray-200 text-gray-900"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChangePassword;
