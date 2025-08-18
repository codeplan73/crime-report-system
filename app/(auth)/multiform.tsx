import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type FormField =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "password"
  | "address"
  | "city"
  | "state"
  | "country"
  | "zip"
  | "company"
  | "position"
  | "experience"
  | "skills"
  | "portfolio"
  | "cardNumber"
  | "expiry"
  | "cvv"
  | "billingAddress"
  | "notes";

type FormData = {
  [key in FormField]: string;
};

type FieldConfig = { name: FormField; label: string };

const MultIformPage = () => {
  const [step, setStep] = useState(1);

  // Store all form data in a single object
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zip: "",
    company: "",
    position: "",
    experience: "",
    skills: "",
    portfolio: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    billingAddress: "",
    notes: "",
  });

  const handleChange = (name: FormField, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = () => {
    Alert.alert("Form Submitted", JSON.stringify(formData, null, 2));
  };

  const renderInputs = (fields: FieldConfig[]) =>
    fields.map((field) => (
      <TextInput
        key={field.name}
        className="border border-gray-300 rounded p-3 mb-3"
        placeholder={field.label}
        value={formData[field.name]}
        onChangeText={(text) => handleChange(field.name, text)}
      />
    ));

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="p-5">
        <Text className="text-2xl font-bold mb-5">Step {step} of 4</Text>

        {step === 1 && (
          <>
            {renderInputs([
              { name: "firstName", label: "First Name" },
              { name: "lastName", label: "Last Name" },
              { name: "email", label: "Email" },
              { name: "phone", label: "Phone" },
              { name: "password", label: "Password" },
            ])}
          </>
        )}

        {step === 2 && (
          <>
            {renderInputs([
              { name: "address", label: "Address" },
              { name: "city", label: "City" },
              { name: "state", label: "State" },
              { name: "country", label: "Country" },
              { name: "zip", label: "Zip Code" },
            ])}
          </>
        )}

        {step === 3 && (
          <>
            {renderInputs([
              { name: "company", label: "Company" },
              { name: "position", label: "Position" },
              { name: "experience", label: "Years of Experience" },
              { name: "skills", label: "Skills" },
              { name: "portfolio", label: "Portfolio URL" },
            ])}
          </>
        )}

        {step === 4 && (
          <View>
            <Text className="text-xl font-semibold mb-4">
              Review Your Details
            </Text>
            {Object.entries(formData).map(([key, value]) => (
              <Text key={key} className="mb-1">
                <Text className="font-semibold">{key}: </Text>
                {value}
              </Text>
            ))}
          </View>
        )}

        <View className="flex-row justify-between mt-5">
          {step > 1 && (
            <TouchableOpacity
              onPress={prevStep}
              className="bg-gray-400 p-3 rounded"
            >
              <Text className="text-white">Back</Text>
            </TouchableOpacity>
          )}

          {step < 4 && (
            <TouchableOpacity
              onPress={nextStep}
              className="bg-blue-500 p-3 rounded ml-auto"
            >
              <Text className="text-white">Next</Text>
            </TouchableOpacity>
          )}

          {step === 4 && (
            <TouchableOpacity
              onPress={handleSubmit}
              className="bg-green-500 p-3 rounded ml-auto"
            >
              <Text className="text-white">Submit</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MultIformPage;
