import Header from "@/components/home/Header";
import { images } from "@/constants/image";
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

import { useUpdateProfile } from "@/hooks/useUsers";
import { supabase } from "@/lib/supabase";
import * as FileSystem from "expo-file-system";
import * as ImagePicker from "expo-image-picker";

const EditProfile = () => {
  const router = useRouter();
  const { profile } = useAuth();
  const updateProfile = useUpdateProfile();

  const [firstName, setFirstName] = useState(profile?.first_name || "");
  const [lastName, setLastName] = useState(profile?.last_name || "");
  const [avatar, setAvatar] = useState(profile?.avatar_url || images.user);
  const [uploading, setUploading] = useState(false);

  // Image Picker
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  async function uploadImage(fileUri: string) {
    // try {
    setUploading(true);

    const fileExt = fileUri.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = fileName;

    const fileBase64 = await FileSystem.readAsStringAsync(fileUri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const fileBuffer = Uint8Array.from(atob(fileBase64), (c) =>
      c.charCodeAt(0)
    );

    // ✅ Convert to Blob
    // const response = await fetch(fileUri);
    // const blob = await response.blob();

    // ✅ Upload to Supabase
    const { data, error } = await supabase.storage
      .from("profile_avatar")
      .upload(filePath, fileBuffer, {
        contentType: "image/jpeg",
      });

    if (error) throw error;

    const { data: publicData } = supabase.storage
      .from("profile_avatar")
      .getPublicUrl(data.path);

    setUploading(false);

    return publicData.publicUrl;

    // ✅ Get Public URL

    // return publicData.publicUrl;
    // } catch (err) {
    //   console.error("Upload error:", err);
    //    setUploading(false);
    //   Alert.alert("Upload failed", "Could not upload avatar");
    //   return null;
    // } finally {
    //   setUploading(false);
    // }
  }

  // Save Profile
  const handleSave = async () => {
    let avatarUrl = profile?.avatar_url;

    if (avatar && avatar !== profile?.avatar_url) {
      const uploadedUrl = await uploadImage(avatar);
      if (uploadedUrl) {
        avatarUrl = uploadedUrl;
      }
    }

    console.log("Saving profile with:", {
      id: profile?.id,
      first_name: firstName,
      last_name: lastName,
      avatar_url: avatarUrl,
    });

    updateProfile.mutate(
      {
        id: profile?.id!,
        first_name: firstName,
        last_name: lastName,
        avatar_url: avatarUrl || "",
      },
      {
        onSuccess: () => {
          Alert.alert("Success", "Profile updated successfully");
          router.back();
        },
        onError: (error: any) => {
          Alert.alert("Error", error.message);
        },
      }
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Edit Profile",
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
              disabled={updateProfile.isPending || uploading}
            >
              {updateProfile.isPending || uploading ? (
                <ActivityIndicator color="#007bff" />
              ) : (
                <Text className="text-blue-600 font-semibold text-lg">
                  Save
                </Text>
              )}
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView className="flex-1 mb-16 px-6">
        <Header title="" />

        {/* Avatar Section */}
        <View className="flex items-center justify-start gap-2">
          <Image
            source={typeof avatar === "string" ? { uri: avatar } : avatar}
            className="h-[200px] w-[200px] rounded-full"
          />
          <TouchableOpacity
            className="bg-blue-100 px-4 py-2 rounded-full mt-2"
            onPress={pickImage}
          >
            <Text className="text-blue-700 font-medium">Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Editable Fields */}
        <View className="mt-2 gap-4">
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
