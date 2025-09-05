import AuthFooter from "@/components/AuthFooter";
import FormInput from "@/components/FormInput";
import { supabase } from "@/lib/supabase";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const SignIn = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    first_name: "",
    last_name: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validateFields = () => {
    const newErrors: { [key: string]: string } = {};

    if (!form.first_name.trim())
      newErrors.first_name = "First name is required";
    if (!form.last_name.trim()) newErrors.last_name = "Last name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.password.trim()) newErrors.password = "Password is required";

    setErrors(newErrors);

    // Return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));

    // Clear the error for that field if user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const submit = async () => {
    if (!validateFields()) return;

    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            first_name: form.first_name,
            last_name: form.last_name,
            email: form.email,
          },
        },
      });

      if (error) Alert.alert(error.message);
    } catch (err) {
      console.error("Error submitting:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <View className="items-center justify-center gap-5 h-44 w-full bg-white pt-16">
        <Text className="text-2xl font-bold uppercase">Crime-Reporting</Text>
      </View>

      <View className="bg-primary flex-1 w-full items-start justify-start gap-6 p-6">
        <Text className="text-2xl font-light text-center w-full">
          Create Your Secure Account
        </Text>

        <View className="w-full flex gap-[16px]">
          {/* First_name */}
          <FormInput
            label="First Name"
            value={form.first_name}
            onChangeText={(text) => handleChange("first_name", text)}
            placeholder="Enter your first name"
            error={errors.fullname}
          />
          <FormInput
            label="Last Name"
            value={form.last_name}
            onChangeText={(text) => handleChange("last_name", text)}
            placeholder="Enter your last name"
            error={errors.fullname}
          />
          {/* Email */}
          <FormInput
            label="Email Address"
            value={form.email}
            onChangeText={(text) => handleChange("email", text)}
            placeholder="Enter your email"
            error={errors.email}
            keyboardType="email-address"
            textContentType="emailAddress"
          />

          {/* Password */}
          <FormInput
            label="Password"
            value={form.password}
            onChangeText={(text) => handleChange("password", text)}
            placeholder="Enter your password"
            error={errors.password}
            secureTextEntry={!showPassword}
            rightIcon={{
              name: showPassword ? "eye-off" : "eye",
              onPress: () => setShowPassword((prev) => !prev),
            }}
          />
          <TouchableOpacity
            className="bg-[#001026] text-center p-[16px] rounded-[16px] items-center"
            onPress={submit}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Text className="text-white-100 font-bold text-lg">Sign Up</Text>
            )}
          </TouchableOpacity>

          <View className="flex justify-center flex-row gap-2">
            <Text className="base-regular text-gray-600">
              Already have an account?
            </Text>
            <Link href="/sign-in" className="base-bold text-slate-950">
              Login
            </Link>
          </View>

          <AuthFooter />
        </View>
      </View>
    </View>
  );
};

export default SignIn;
