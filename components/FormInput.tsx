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
    <View className="gap-1">
      <Text className="text-lg text-slate-600 font-semibold">{label}</Text>
      <View className="flex-row items-center bg-white p-[16px] rounded-[16px] border border-gray-300 w-full">
        <TextInput
          className="flex-1 text-base"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#888"
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          textContentType={textContentType}
          {...rest}
        />
        {rightIcon && (
          <TouchableOpacity onPress={rightIcon.onPress}>
            <MaterialCommunityIcons
              name={
                rightIcon.name as keyof typeof MaterialCommunityIcons.glyphMap
              }
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text className="text-red-500 text-sm mt-1">{error}</Text>}
    </View>
  );
};

export default FormInput;
