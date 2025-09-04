import LoadingScreen from "@/components/LoadingScreen";
import { useAuth } from "@/providers/AuthProvider";
import { Redirect, Slot } from "expo-router";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

export default function AuthTabLayout() {
  const { session, loading, profile, isAdmin } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (session && !profile) {
    return <LoadingScreen />;
  }

  if (session) {
    return <Redirect href={isAdmin ? "/(admin)" : "/(user)"} />;
  }

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1">
          <Slot />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
