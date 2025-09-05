import Header from "@/components/home/Header";
import { images } from "@/constants/image";
import { useAuth } from "@/providers/AuthProvider";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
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

const EditProfile = () => {
  const router = useRouter();
  const { profile } = useAuth();

  const [firstName, setFirstName] = useState(profile?.first_name || "");
  const [lastName, setLastName] = useState(profile?.last_name || "");
  const [avatar, setAvatar] = useState(profile?.avatar_url || images.user);

  // Image Picker Handler
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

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
          title: "Edit Profile",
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
          <TouchableOpacity
            className="bg-blue-100 px-4 py-2 rounded-full mt-2"
            onPress={pickImage}
          >
            <Text className="text-blue-700 font-medium">Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Editable Fields */}
        <View className="mt-8 gap-4">
          <View>
            <Text className="text-gray-600 mb-1">First Name</Text>
            <TextInput
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter first name"
              className="bg-white px-4 py-3 rounded-xl border border-gray-200 text-gray-900"
            />
          </View>

          <View>
            <Text className="text-gray-600 mb-1">Last Name</Text>
            <TextInput
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter last name"
              className="bg-white px-4 py-3 rounded-xl border border-gray-200 text-gray-900"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditProfile;
