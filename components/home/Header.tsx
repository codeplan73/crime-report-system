import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { Pressable, Text, View } from "react-native";

const Header = () => {
  return (
    <View className="flex-row items-center justify-between px-2 py-3">
      <Text className="text-3xl font-light text-black">Dashboard</Text>

      <Pressable>
        {({ pressed }) => (
          <FontAwesome
            name="bell-o"
            size={25}
            color="#"
            style={{ opacity: pressed ? 0.5 : 1 }}
          />
        )}
      </Pressable>
    </View>
  );
};

export default Header;
