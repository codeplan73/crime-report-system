import Header from "@/components/home/Header";
import ReportCrimeBtn from "@/components/home/ReportCrimeBtn";
import { images } from "@/constants/image";
import { supabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await supabase.auth.signOut().then(() => {
        console.log("User signed out");
      });
      router.replace("/(auth)/sign-in");
    } catch (error) {}
  };
  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Header title="Settings" />
        <View className="flex flex-col items-center rounded-2xl ">
          <Image
            source={images.user}
            className="h-[72px] w-[72px] object-contain rounded-full"
          />
          <Text className="text-4xl font-normal text-gray-900">
            Alison Jade
          </Text>
          <Text className="text-gray-600 mb-2">user@gmail.com</Text>

          <ReportCrimeBtn title="Log Out" handlePress={handleLogout} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
