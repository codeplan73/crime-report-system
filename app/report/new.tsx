import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import * as FileSystem from "expo-file-system";
import * as ImagePicker from "expo-image-picker";

import FormInput from "@/components/FormInput";
import TextWrapper from "@/components/TextWrapper";
import { incidentTypes } from "@/constants/data";
import { useInsertReport } from "@/hooks/reports/useReport";
import { supabase } from "@/lib/supabase";
import { generateUnique7Digit } from "@/lib/uniqueNumbers";
import { useAuth } from "@/providers/AuthProvider";
import Ionicons from "@expo/vector-icons/Ionicons";
import DatePicker from "react-native-date-picker";
import DropDownPicker from "react-native-dropdown-picker";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";
import FormHeader from "./_components/FormHeader";

const ReportIncidentScreen = () => {
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownValue, setDropdownValue] = useState(null);
  const [dropdownItems, setDropdownItems] = useState([
    { label: "Social Media", value: "Social Media" },
    { label: "Email", value: "Email" },
    { label: "Banking Website/App", value: "Banking Website/App" },
    { label: "Shopping Website", value: "Shopping Website" },
    { label: "Messaging App", value: "Messaging App" },
    { label: "Other Website/App", value: "Other Website/App" },
  ]);

  const [form, setForm] = useState({
    incident_type: [] as string[],
    date: "",
    time: "",
    medium: [] as string[],
    description: "",
    suspectUsername: "",
    suspectEmail: "",
    suspectPhone: "",
    suspectSocialMedia: "",
    otherInfo: "",
    file: "",
  });

  const { mutate: insertReport } = useInsertReport();
  const router = useRouter();
  const { session, profile } = useAuth();

  const toggleIncidentType = (type: string) => {
    setForm((prev) => ({
      ...prev,
      incident_type: prev.incident_type.includes(type)
        ? prev.incident_type.filter((t) => t !== type)
        : [...prev.incident_type, type],
    }));
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  // image upload
  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    // console.log(result);

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setForm((prev) => ({ ...prev, file: uri }));
    }
  };

  async function uploadImage(fileUri: string) {
    const fileExt = fileUri.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const fileBase64 = await FileSystem.readAsStringAsync(fileUri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const fileBuffer = Uint8Array.from(atob(fileBase64), (c) =>
      c.charCodeAt(0)
    );

    const { data, error } = await supabase.storage
      .from("report_image")
      .upload(filePath, fileBuffer, {
        contentType: "image/jpeg",
      });

    if (error) {
      console.error("Upload error:", error);
      return null;
    }

    return data.path;
  }

  const handleSubmit = async () => {
    if (dropdownValue) {
      setForm((prev) => ({ ...prev, medium: [dropdownValue] }));
    }

    const caseFile = generateUnique7Digit();

    if (
      form.incident_type.length === 0 ||
      !form.date ||
      !form.time ||
      form.medium.length === 0 ||
      !form.description ||
      !form.suspectUsername ||
      !form.suspectEmail ||
      !form.suspectPhone ||
      !form.suspectSocialMedia ||
      !form.otherInfo ||
      !form.file
    ) {
      Alert.alert(
        "Validation Error",
        "Please fill all fields. If a field is not applicable, enter NIL."
      );
      return;
    }

    try {
      setLoading(true);
      // ⬇️ Upload image first
      const imagePath = await uploadImage(form.file);

      if (!imagePath) {
        Alert.alert("Upload Error", "Failed to upload evidence image.");
        return;
      }

      // ⬇️ Get public URL from Supabase
      const { data: publicUrlData } = supabase.storage
        .from("report_image")
        .getPublicUrl(imagePath);

      const publicUrl = publicUrlData?.publicUrl ?? "";

      // ✅ Map form state to DB schema
      const payload = {
        incident_type: form.incident_type,
        date: form.date,
        time: form.time,
        medium: form.medium,
        description: form.description,
        suspect_username: form.suspectUsername,
        suspect_email: form.suspectEmail,
        suspect_phone: form.suspectPhone,
        suspect_socials: form.suspectSocialMedia,
        suspect_others: form.otherInfo,
        evidence_file: publicUrl,
        case_number: caseFile,
        status: "Pending",
        userId: session?.user.id ?? "",
        reporter_name: `${profile.first_name} ${profile.last_name}`,
      };

      insertReport(payload, {
        onSuccess: () => {
          Alert.alert(`Report submitted successfully!`);
          router.push("/(user)");
        },
        onError: (err) => {
          Alert.alert("Error", err.message);
        },
      });
    } catch (error) {
      setLoading(false);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <KeyboardAwareScrollView
          contentContainerStyle={{ flexGrow: 1, padding: 16 }}
          showsVerticalScrollIndicator={false}
        >
          <FormHeader step={step} />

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
                    className={`px-3 py-2 mb-2 rounded-xl border w-[48%] ${
                      form.incident_type.includes(type)
                        ? "bg-slate-800 border-slate-800"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <Text
                      className={`text-sm text-center ${
                        form.incident_type.includes(type)
                          ? "text-white"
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
                <TouchableOpacity
                  onPress={() => setShowDatePicker(true)}
                  className="flex-1 bg-white border border-gray-300 px-4 py-3 rounded-2xl"
                >
                  <Text className="text-slate-600 text-sm">Date</Text>
                  <Text className="text-slate-800 font-medium">
                    {form.date || "Select date"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setShowTimePicker(true)}
                  className="flex-1 bg-white border border-gray-300 px-4 py-3 rounded-2xl"
                >
                  <Text className="text-slate-600 text-sm">Time</Text>
                  <Text className="text-slate-800 font-medium">
                    {form.time || "Select time"}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Date Modal */}
              <Modal transparent visible={showDatePicker} animationType="slide">
                <View className="flex-1 bg-black/50 justify-center items-center">
                  <View className="bg-white p-4 rounded-2xl w-[90%]">
                    <DatePicker
                      mode="datetime"
                      date={date}
                      onDateChange={setDate}
                    />
                    <TouchableOpacity
                      onPress={() => {
                        handleChange("date", date.toDateString());
                        setShowDatePicker(false);
                      }}
                      className="bg-blue-600 mt-4 rounded-xl py-3"
                    >
                      <Text className="text-center text-white font-semibold">
                        Confirm Date
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>

              {/* Time Modal */}
              <Modal transparent visible={showTimePicker} animationType="slide">
                <View className="flex-1 bg-black/50 justify-center items-center">
                  <View className="bg-white p-4 rounded-2xl w-[90%]">
                    <DatePicker
                      mode="time"
                      date={date}
                      onDateChange={setDate}
                    />
                    <TouchableOpacity
                      onPress={() => {
                        handleChange(
                          "time",
                          date.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        );
                        setShowTimePicker(false);
                      }}
                      className="bg-blue-600 mt-4 rounded-xl py-3"
                    >
                      <Text className="text-center text-white font-semibold">
                        Confirm Time
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>

              {/* Medium */}
              <Text className="text-slate-600 font-medium mb-2">
                Where did the incident happen?
              </Text>

              {/* Dropdown Example */}
              <DropDownPicker
                open={dropdownOpen}
                value={dropdownValue}
                items={dropdownItems}
                setOpen={setDropdownOpen}
                setValue={setDropdownValue}
                setItems={setDropdownItems}
                placeholder="Select related platform"
                listMode="SCROLLVIEW"
                style={{
                  borderRadius: 16,
                  borderColor: "#D1D5DB",
                  marginBottom: 16,
                }}
              />

              {/* Description */}
              <FormInput
                label="Please describe what happened"
                value={form.description}
                onChangeText={(text) => handleChange("description", text)}
                placeholder="*Please include a timeline of events, communications, financial loss, and impact."
                multiline
              />
            </View>
          )}

          {step === 2 && (
            <View className="px-4">
              <Text className="text-lg font-semibold text-slate-700 mb-3">
                Add Suspect Information
              </Text>
              <View className="flex gap-6">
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
            </View>
          )}

          {step === 3 && (
            <View className="p-4">
              {form.file && (
                <Image
                  className="h-52 w-auto rounded-md"
                  source={{ uri: form.file || "" }}
                />
              )}
              <Text className="text-lg font-semibold text-slate-700 mb-3">
                Upload Supporting Evidence
              </Text>
              <TouchableOpacity
                onPress={pickImage}
                className="border-2 border-dashed border-gray-400 bg-gray-50 rounded-2xl justify-center items-center flex-row gap-2"
              >
                <Text className="text-slate-500">Upload files here</Text>
                <Ionicons name="cloud-upload" color="#E1E2E7" size={50} />
              </TouchableOpacity>
            </View>
          )}

          {step === 4 && (
            <View className="p-4">
              <Text className="text-lg font-normal text-slate-800 mb-4">
                Review and Submit
              </Text>
              <View className="bg-white rounded-2xl p-4">
                <TextWrapper
                  label="Incident Type"
                  value={form.incident_type.join(",")}
                />
                <TextWrapper
                  label="Date & Time:"
                  value={`${form.date} & ${form.time}`}
                />
                <TextWrapper label="Medium" value={dropdownValue!} />
                <TextWrapper label="Description" value={form.description} />

                <Text className="font-semibold border-b border-b-slate-500 text-xl text-slate-800">
                  Suspect Info
                </Text>
                <TextWrapper label="Username" value={form.suspectUsername} />
                <TextWrapper label="Email" value={form.suspectEmail} />
                <TextWrapper label="Phone" value={form.suspectPhone} />
                <TextWrapper label="Socials" value={form.suspectSocialMedia} />
                <TextWrapper label="Others" value={form.otherInfo} />
              </View>
            </View>
          )}

          {/* Navigation Buttons */}
          <View className="flex-row justify-between p-4">
            {step > 1 && (
              <TouchableOpacity onPress={handleBack} className="shadow">
                <Text className="">
                  <Ionicons name="chevron-back-sharp" color="gray" size={32} />
                </Text>
              </TouchableOpacity>
            )}

            {step < 4 ? (
              <TouchableOpacity onPress={handleNext} className="shadow">
                <Ionicons name="chevron-forward-sharp" color="gray" size={32} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                disabled={loading}
                onPress={handleSubmit}
                className={`px-6 py-3 rounded-2xl ml-auto shadow flex-row items-center justify-center ${
                  loading ? "bg-slate-400" : "bg-slate-800"
                }`}
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text className="text-white font-semibold">Submit</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        </KeyboardAwareScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ReportIncidentScreen;
