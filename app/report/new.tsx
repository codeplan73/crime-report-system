import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { ProgressStep, ProgressSteps } from "react-native-progress-steps";
import { SafeAreaView } from "react-native-safe-area-context";

type FormField =
  | "incidentType"
  | "date"
  | "time"
  | "medium"
  | "description"
  | "suspectUsername"
  | "suspectEmail"
  | "suspectPhone"
  | "suspectSocialMedia"
  | "otherInfo"
  | "file";

type FormData = {
  [key in FormField]: string;
};

type FieldConfig = { name: FormField; label: string };

const NewReportForm = () => {
  const [step, setStep] = useState(1);
  const [step1Data, setStep1Data] = useState({ name: "", address: "" });
  const [step2Data, setStep2Data] = useState({ email: "", username: "" });
  const [step3Data, setStep3Data] = useState({
    password: "",
    retypePassword: "",
  });

  // Store all form data in a single object
  const [formData, setFormData] = useState<FormData>({
    incidentType: "",
    date: "",
    time: "",
    medium: "",
    description: "",
    suspectUsername: "",
    suspectEmail: "",
    suspectPhone: "",
    suspectSocialMedia: "",
    otherInfo: "",
    file: "",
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
    <SafeAreaView className="flex-1 bg-[#FAF9FC]">
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <View>
          <Text>NewReportForm</Text>
        </View>

        <View style={styles.container}>
          <ProgressSteps>
            <ProgressStep label="Step 1">
              <View>
                <Text style={styles.label}>Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Name"
                  value={step1Data.name}
                  onChangeText={(text) =>
                    setStep1Data({ ...step1Data, name: text })
                  }
                />
                <Text style={styles.label}>Address</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Address"
                  value={step1Data.address}
                  onChangeText={(text) =>
                    setStep1Data({ ...step1Data, address: text })
                  }
                />
              </View>
            </ProgressStep>
            <ProgressStep label="Step 2">
              <View>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  value={step2Data.email}
                  onChangeText={(text) =>
                    setStep2Data({ ...step2Data, email: text })
                  }
                />
                <Text style={styles.label}>Username</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Username"
                  value={step2Data.username}
                  onChangeText={(text) =>
                    setStep2Data({ ...step2Data, username: text })
                  }
                />
              </View>
            </ProgressStep>
            <ProgressStep label="Step 3">
              <View>
                <Text style={styles.label}>Password</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  secureTextEntry={true}
                  value={step3Data.password}
                  onChangeText={(text) =>
                    setStep3Data({ ...step3Data, password: text })
                  }
                />
                <Text style={styles.label}>Retype Password</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Retype Password"
                  secureTextEntry={true}
                  value={step3Data.retypePassword}
                  onChangeText={(text) =>
                    setStep3Data({ ...step3Data, retypePassword: text })
                  }
                />
              </View>
            </ProgressStep>
          </ProgressSteps>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginHorizontal: 5,
    marginTop: 10,
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#e8f5e9",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 10,
    marginTop: 10,
  },
});

export default NewReportForm;
