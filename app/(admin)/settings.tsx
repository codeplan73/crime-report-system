import Header from "@/components/home/Header";
import ReportCrimeBtn from "@/components/ReportCrimeBtn";
import { images } from "@/constants/image";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/providers/AuthProvider";
import { FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  // const [avatar, setAvatar] = useState(profile?.avatar_url || images.user);
  const router = useRouter();
  const { profile } = useAuth();

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      router.replace("/(auth)/sign-in");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const avatar = profile?.avatar_url ?? images.user;

  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC] mb-20">
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        <Header title="Settings" />

        {/* Profile Info */}
        <View className="flex flex-col items-center gap-2 ">
          <Image
            // source={images.user}
            source={typeof avatar === "string" ? { uri: avatar } : avatar}
            className="h-[200px] w-[200px] rounded-full"
          />
          <Text className="text-2xl font-semibold text-gray-900">
            {profile?.first_name}
            {profile?.last_name}
          </Text>
          <Text className="text-gray-600">{profile?.email}</Text>
          <ReportCrimeBtn title="Log Out" handlePress={handleLogout} />
        </View>

        {/* Account Settings */}
        <View className="flex flex-col gap-3">
          <Text className="text-lg font-bold text-gray-800">
            Account Settings
          </Text>

          <Link asChild href="/profile/edit">
            <TouchableOpacity className="bg-[#E1E2E7] rounded-xl px-5 py-4 flex flex-row items-center">
              <MaterialIcons name="person-outline" size={24} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-700 text-base">
                Edit Profile
              </Text>
              <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </Link>

          <Link asChild href="/profile/password">
            <TouchableOpacity className="bg-[#E1E2E7] rounded-xl px-5 py-4 flex flex-row items-center">
              <Ionicons name="lock-closed-outline" size={22} color="#374151" />
              <Text className="flex-1 ml-4 text-gray-700 text-base">
                Security
              </Text>
              <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </Link>

          <Link asChild href="/(admin)/settings">
            <TouchableOpacity className="bg-[#E1E2E7] rounded-xl px-5 py-4 flex flex-row items-center">
              <Ionicons
                name="notifications-outline"
                size={22}
                color="#374151"
              />
              <Text className="flex-1 ml-4 text-gray-700 text-base">
                Notifications
              </Text>
              <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </Link>
        </View>

        {/* Legal & Info */}
        <View className="flex flex-col gap-3 mt-6">
          <Text className="text-lg font-bold text-gray-800">
            Legal & Information
          </Text>

          <Link asChild href="/(admin)/settings">
            <TouchableOpacity className="bg-[#E1E2E7] rounded-xl px-5 py-4 flex flex-row items-center">
              <Ionicons
                name="shield-checkmark-outline"
                size={22}
                color="#374151"
              />
              <Text className="flex-1 ml-4 text-gray-700 text-base">
                Privacy Policy
              </Text>
              <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </Link>

          <Link asChild href="/(admin)/settings">
            <TouchableOpacity className="bg-[#E1E2E7] rounded-xl px-5 py-4 flex flex-row items-center">
              <Ionicons
                name="document-text-outline"
                size={22}
                color="#374151"
              />
              <Text className="flex-1 ml-4 text-gray-700 text-base">
                Terms of Service
              </Text>
              <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
