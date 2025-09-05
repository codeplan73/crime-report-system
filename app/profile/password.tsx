import { images } from "@/constants/image";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/providers/AuthProvider";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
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

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [avatar, setAvatar] = useState(profile?.avatar_url || images.user);
  const [loading, setLoading] = useState(false);

  // Save Handler
  const handleSave = async () => {
    if (!newPassword || !confirmPassword) {
      return Alert.alert("Error", "All fields are required.");
    }

    if (newPassword.length < 6) {
      return Alert.alert("Error", "Password must be at least 6 characters.");
    }

    if (newPassword !== confirmPassword) {
      return Alert.alert(
        "Error",
        "New password and confirmation do not match."
      );
    }

    try {
      setLoading(true);

      // If using Supabase
      await supabase.auth.refreshSession();
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      Alert.alert("Success", "Password changed successfully!");
      router.back();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Change Password",
          headerStyle: { backgroundColor: "#FAF9FC" },
          headerShadowVisible: false,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back-sharp" size={24} color="#001C3B" />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={handleSave}
              disabled={loading}
              className={loading ? "opacity-50" : ""}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#2563eb" />
              ) : (
                <Text className="text-blue-600 font-semibold text-lg">
                  Save
                </Text>
              )}
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView className="flex-1 px-6">
        {/* Avatar Section */}
        <View className="flex items-center gap-2">
          <Image
            source={typeof avatar === "string" ? { uri: avatar } : avatar}
            className="h-[100px] w-[100px] rounded-full"
          />
        </View>

        {/* Editable Fields */}
        <View className="mt-2 gap-4">
          <View>
            <Text className="text-gray-600 mb-1">New Password</Text>
            <TextInput
              value={newPassword}
              onChangeText={setNewPassword}
              editable={!loading}
              secureTextEntry
              placeholder="Enter new password"
              className="bg-white px-4 py-3 rounded-xl border border-gray-200 text-gray-900"
            />
          </View>

          <View>
            <Text className="text-gray-600 mb-1">Confirm Password</Text>
            <TextInput
              value={confirmPassword}
              editable={!loading}
              onChangeText={setConfirmPassword}
              secureTextEntry
              placeholder="Confirm new password"
              className="bg-white px-4 py-3 rounded-xl border border-gray-200 text-gray-900"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChangePassword;
