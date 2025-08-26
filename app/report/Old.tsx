import Button from "@/components/Button";
import FormInput from "@/components/FormInput";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import DatePicker from "react-native-date-picker";
import { SelectList } from "react-native-dropdown-select-list";
import { Checkbox } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

const incidentTypes = [
  "Phishing / Scam Email",
  "Online Harassment / Cyberbullying",
  "Identity Theft",
  "Hacking / Unauthorized Access",
  "Financial Fraud",
  "Ransomware",
  "Online Impersonation",
  "Others",
];

const mediums = [
  "Social Media",
  "Email",
  "Banking Website/App",
  "Shopping Website",
  "Messaging App",
  "Other Website/App",
];

const data = [
  { key: "1", value: "Mobiles", disabled: true },
  { key: "2", value: "Appliances" },
  { key: "3", value: "Cameras" },
  { key: "4", value: "Computers", disabled: true },
  { key: "5", value: "Vegetables" },
  { key: "6", value: "Diary Products" },
  { key: "7", value: "Drinks" },
];

const ReportIncidentScreen = () => {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState(new Date());
  const [selected, setSelected] = useState("");
  const [form, setForm] = useState({
    incidentType: [] as string[],
    date: "",
    time: "",
    medium: [] as string[], // multiple selection for UI consistency
    description: "",
    suspectUsername: "",
    suspectEmail: "",
    suspectPhone: "",
    suspectSocialMedia: "",
    otherInfo: "",
    file: "",
  });

  const toggleIncidentType = (type: string) => {
    setForm((prev) => ({
      ...prev,
      incidentType: prev.incidentType.includes(type)
        ? prev.incidentType.filter((t) => t !== type)
        : [...prev.incidentType, type],
    }));
  };

  const toggleMedium = (medium: string) => {
    setForm((prev) => ({
      ...prev,
      medium: prev.medium.includes(medium)
        ? prev.medium.filter((m) => m !== medium)
        : [...prev.medium, medium],
    }));
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const handleSubmit = () => {
    console.log("Final Submitted Data:", form);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView className="flex-1 ">
          {/* Header */}
          <View className="px-4 py-3 border-b border-gray-200 bg-white">
            <Text className="text-xl font-bold text-slate-800">
              New Crime Report
            </Text>
            <Text className="text-sm text-slate-500 mt-1">
              Step {step} of 4
            </Text>
          </View>

          {/* Step 1: Incident Details */}
          {step === 1 && (
            <View className="p-4">
              <Text className="text-lg font-semibold text-slate-700 mb-3">
                Incident Type
              </Text>
              <View className="flex-row flex-wrap justify-between gap-1 mb-4">
                {incidentTypes.map((type) => (
                  <TouchableOpacity
                    key={type}
                    onPress={() => toggleIncidentType(type)}
                    className={`px-3 py-2 mb-2 bg-slate-50 rounded-xl border w-[48%] justify-center ${
                      form.incidentType.includes(type)
                        ? "bg-slate-800 border-slate-800"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <Text
                      className={`text-sm ${
                        form.incidentType.includes(type)
                          ? "text-black"
                          : "text-slate-600"
                      }`}
                    >
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Date & Time */}
              <View className="flex-row gap-3 mb-4">
                <View className="flex-1">
                  <FormInput
                    label="Date"
                    value={form.date}
                    onChangeText={(text) => handleChange("date", text)}
                    placeholder="dd/mm/yy"
                  />
                </View>
                <View className="flex-1">
                  <FormInput
                    label="Time"
                    value={form.time}
                    onChangeText={(text) => handleChange("time", text)}
                    placeholder="--:--"
                  />
                </View>
              </View>
              <DatePicker date={date} mode="datetime" onDateChange={setDate} />

              <SelectList
                setSelected={(val: any) => setSelected(val)}
                data={data}
                save="value"
              />

              {/* Medium (multi-select checkboxes) */}
              <Text className="text-slate-600 font-medium mb-2">
                Where did the incident happen?
              </Text>
              <View className="flex-row flex-wrap justify-between bg-white rounded-2xl border border-gray-300 p-3 mb-4">
                {mediums.map((m) => (
                  <TouchableOpacity
                    key={m}
                    onPress={() => toggleMedium(m)}
                    className="flex-row justify-start items-center mb-2"
                  >
                    <Checkbox
                      status={form.medium.includes(m) ? "checked" : "unchecked"}
                      onPress={() => toggleMedium(m)}
                    />
                    <Text className="ml-2 text-slate-700">{m}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Description */}
              <FormInput
                label="Please describe what happened"
                value={form.description}
                onChangeText={(text) => handleChange("description", text)}
                placeholder="*Please include a timeline of events, any communication you had, any financial loss incurred, and the impact this has had."
                multiline
              />
            </View>
          )}

          {/* Step 2: Suspect Information */}
          {step === 2 && (
            <View className="p-4">
              <Text className="text-lg font-semibold text-slate-700 mb-3">
                Add Suspect Information
              </Text>
              <FormInput
                label="Suspect Name or Username"
                value={form.suspectUsername}
                onChangeText={(t) => handleChange("suspectUsername", t)}
                placeholder="Enter suspect username"
              />
              <FormInput
                label="Suspect Email Address"
                value={form.suspectEmail}
                onChangeText={(t) => handleChange("suspectEmail", t)}
                placeholder="Enter suspect email"
                keyboardType="email-address"
              />
              <FormInput
                label="Suspect Phone Number"
                value={form.suspectPhone}
                onChangeText={(t) => handleChange("suspectPhone", t)}
                placeholder="Enter suspect phone"
                keyboardType="phone-pad"
              />
              <FormInput
                label="Suspect Website or Social Media Profile URL"
                value={form.suspectSocialMedia}
                onChangeText={(t) => handleChange("suspectSocialMedia", t)}
                placeholder="Enter profile URL"
              />
              <FormInput
                label="Any other identifying information"
                value={form.otherInfo}
                onChangeText={(t) => handleChange("otherInfo", t)}
                placeholder="Additional details"
                multiline
              />
            </View>
          )}

          {/* Step 3: Upload Evidence */}
          {step === 3 && (
            <View className="p-4">
              <Text className="text-lg font-semibold text-slate-700 mb-3">
                Upload Supporting Evidence
              </Text>
              <TouchableOpacity className="border-2 border-dashed border-gray-400 bg-gray-50 h-64 rounded-2xl justify-center items-center">
                <Text className="text-slate-500">Upload files here ⟳</Text>
              </TouchableOpacity>

              <Button
                className="mt-6"
                title=" Save & Continue"
                onPress={handleNext}
              />
            </View>
          )}

          {/* Step 4: Summary */}
          {step === 4 && (
            <View className="p-4">
              <Text className="text-lg font-semibold text-slate-700 mb-3">
                Review Your Report
              </Text>
              <View className="bg-white rounded-2xl p-4 border border-gray-200">
                <Text className="font-medium text-slate-800">
                  Incident Type:
                </Text>
                <Text className="text-slate-600 mb-2">
                  {form.incidentType.join(", ")}
                </Text>

                <Text className="font-medium text-slate-800">Date & Time:</Text>
                <Text className="text-slate-600 mb-2">
                  {form.date} at {form.time}
                </Text>

                <Text className="font-medium text-slate-800">Medium:</Text>
                <Text className="text-slate-600 mb-2">
                  {form.medium.join(", ")}
                </Text>

                <Text className="font-medium text-slate-800">Description:</Text>
                <Text className="text-slate-600 mb-2">{form.description}</Text>

                <Text className="font-medium text-slate-800">
                  Suspect Info:
                </Text>
                <Text className="text-slate-600">
                  {form.suspectUsername} | {form.suspectEmail} |{" "}
                  {form.suspectPhone}
                </Text>
              </View>
            </View>
          )}

          {/* Navigation Buttons */}
          <View className="flex-row justify-between mt-8 p-4">
            {step > 1 && (
              <TouchableOpacity
                onPress={handleBack}
                className="bg-gray-300 px-6 py-3 rounded-2xl"
              >
                <Text className="text-slate-700 font-semibold">Back</Text>
              </TouchableOpacity>
            )}

            {step < 4 ? (
              <TouchableOpacity
                onPress={handleNext}
                className="bg-blue-600 px-6 py-3 rounded-2xl ml-auto"
              >
                <Text className="text-white font-semibold">Next</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={handleSubmit}
                className="bg-green-600 px-6 py-3 rounded-2xl ml-auto"
              >
                <Text className="text-white font-semibold">Submit</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ReportIncidentScreen;
