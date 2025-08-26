import { FormInputProps } from "@/type";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

const FormInput: React.FC<FormInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType = "default",
  secureTextEntry = false,
  textContentType = "none",
  rightIcon,
  ...rest
}) => {
  return (
    <View className="gap-1 w-full">
      {/* Label */}
      <Text className="text-base text-slate-600 font-semibold">{label}</Text>

      {/* Input Container */}
      <View className="flex-row items-center bg-white px-3 rounded-2xl border border-gray-300 w-full">
        <TextInput
          className="flex-1 text-base text-black"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#888"
          keyboardType={keyboardType}
          autoCorrect={false}
          autoCapitalize={"none"}
          secureTextEntry={secureTextEntry}
          textContentType={textContentType}
          textAlignVertical="top"
          style={{
            paddingVertical: 10, // fixes clipping
            minHeight: 45, // consistent height
          }}
          {...rest}
        />

        {/* Right Icon (toggle password, etc.) */}
        {rightIcon && (
          <TouchableOpacity onPress={rightIcon.onPress} className="pl-2">
            <MaterialCommunityIcons
              name={
                rightIcon.name as keyof typeof MaterialCommunityIcons.glyphMap
              }
              size={22}
              color="#666"
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Error Message */}
      {error && <Text className="text-red-500 text-sm mt-1">{error}</Text>}
    </View>
  );
};

export default FormInput;
