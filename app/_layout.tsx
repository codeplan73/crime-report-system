import AuthProvider from "@/providers/AuthProvider";
import QueryProvider from "@/providers/QueryProvider";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "./global.css";

// Keep splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    "QuickSand-Bold": require("../assets/fonts/Quicksand-Bold.ttf"),
    "QuickSand-Medium": require("../assets/fonts/Quicksand-Medium.ttf"),
    "QuickSand-Regular": require("../assets/fonts/Quicksand-Regular.ttf"),
    "QuickSand-SemiBold": require("../assets/fonts/Quicksand-SemiBold.ttf"),
    "QuickSand-Light": require("../assets/fonts/Quicksand-Light.ttf"),
  });

  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, error]);

  if (!fontsLoaded) {
    return null; // splash stays visible
  }

  return (
    <AuthProvider>
      <QueryProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </QueryProvider>
    </AuthProvider>
  );
}

// import AuthProvider from "@/providers/AuthProvider";
// import QueryProvider from "@/providers/QueryProvider";
// import { useFonts } from "expo-font";
// import { Stack } from "expo-router";
// import * as SplashScreen from "expo-splash-screen";
// import { useEffect, useRef, useState } from "react";
// import { Animated, StyleSheet, View } from "react-native";
// import "./global.css";

// SplashScreen.preventAutoHideAsync();

// export default function RootLayout() {
//   const [fontsLoaded, error] = useFonts({
//     "QuickSand-Bold": require("../assets/fonts/Quicksand-Bold.ttf"),
//     "QuickSand-Medium": require("../assets/fonts/Quicksand-Medium.ttf"),
//     "QuickSand-Regular": require("../assets/fonts/Quicksand-Regular.ttf"),
//     "QuickSand-SemiBold": require("../assets/fonts/Quicksand-SemiBold.ttf"),
//     "QuickSand-Light": require("../assets/fonts/Quicksand-Light.ttf"),
//   });

//   const [showSplash, setShowSplash] = useState(true); // controls overlay visibility
//   const fadeAnim = useRef(new Animated.Value(1)).current;

//   useEffect(() => {
//     if (error) throw error;

//     if (fontsLoaded) {
//       // Start fade-out when ready
//       Animated.timing(fadeAnim, {
//         toValue: 0,
//         duration: 800,
//         useNativeDriver: true,
//       }).start(async () => {
//         await SplashScreen.hideAsync(); // hide native splash
//         setShowSplash(false); // remove overlay AFTER fade completes
//       });
//     }
//   }, [fontsLoaded, error]);

//   return (
//     <View style={{ flex: 1 }}>
//       <AuthProvider>
//         <QueryProvider>
//           <Stack screenOptions={{ headerShown: false }} />
//         </QueryProvider>
//       </AuthProvider>

//       {/* Overlay splash fade */}
//       {showSplash && (
//         <Animated.View style={[styles.splash, { opacity: fadeAnim }]}>
//           <Animated.Image
//             source={require("../assets/images/splash.png")}
//             style={styles.image}
//             resizeMode="cover"
//           />
//         </Animated.View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   splash: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: "#ffffff",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   image: {
//     width: 200,
//     height: 200,
//   },
// });
