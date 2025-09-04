import { useAuth } from "@/providers/AuthProvider";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Redirect, Tabs } from "expo-router";

export default function UserLayout() {
  const { session, isAdmin } = useAuth();

  // 🚨 redirect admins away from (user)
  if (session && isAdmin) {
    return <Redirect href={"/(admin)"} />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        // tabBarActiveTintColor: "#FE8C00",
        tabBarActiveTintColor: "#001C3B",
        // tabBarInactiveTintColor: "#1C1B1C",
        tabBarStyle: {
          borderTopLeftRadius: 50,
          borderTopRightRadius: 50,
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
          marginHorizontal: 20,
          height: 60,
          position: "absolute",
          bottom: 30,
          backgroundColor: "white",
          //   shadowColor: "#1a1a1a",
          //   shadowOffset: { width: 0, height: 2 },
          //   shadowOpacity: 0.1,
          //   shadowRadius: 4,
          //   elevation: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="home" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: "My Reports",

          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="file-text-o" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="help"
        options={{
          title: "Help",

          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="exclamation-circle" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",

          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="user-circle" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
