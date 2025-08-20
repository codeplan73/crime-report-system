import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { Pressable, Text, View } from "react-native";

const Header = ({ title, action }: { title: string; action?: boolean }) => {
  return (
    <View className="flex-row items-center justify-between py-3">
      <Text className="text-3xl font-light text-black">{title}</Text>

      {action && (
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
      )}
    </View>
  );
};

export default Header;
