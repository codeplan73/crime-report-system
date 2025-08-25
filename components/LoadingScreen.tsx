import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function LoadingScreen() {
  return (
    <View style={styles.overlay}>
      <ActivityIndicator size="large" color="#ffffff" />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject, // cover entire parent
    backgroundColor: "rgba(0,0,0,0.3)", // transparent dim overlay
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
});
