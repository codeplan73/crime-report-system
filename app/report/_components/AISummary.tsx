import { ReportProps } from "@/type";
import { OpenAI } from "openai";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const openai = new OpenAI({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY,
});

const AISummary = ({ report }: { report: ReportProps }) => {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  console.log(report?.evidence_file);

  async function generateSummary() {
    setLoading(true);

    try {
      // Convert details into a prompt
      const prompt = `
        Analyze the following crime report and provide a clear and concise summary:
        - Report Type: ${report.incident_type[0]}
        - Description: ${report.description}
        - Date & Time: ${report.date}
        - Platform: ${report.medium}
        - Suspect: Name: ${report.suspect_username}, 
                   Email: ${report.suspect_email}, 
                   Phone: ${report.suspect_phone}, 
                   Socials: ${report.suspect_socials}

        Please summarize the report in simple, professional language.
      `;

      // Call OpenAI
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-", // you can use gpt-3.5-turbo for cheaper cost
        messages: [{ role: "user", content: prompt }],
      });
      const aiText = response.choices?.[0]?.message?.content ?? "";
      setSummary(aiText);
    } catch (error) {
      console.error("Error generating summary:", error);
      setSummary("❌ Failed to generate summary. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView className="pt-6 px-4 mb-10 bg-white">
      <View className="gap-4">
        <View className="flex-1 items-start justify-center">
          <Text className="text-2xl font-semibold">🤖 AI Summary</Text>
        </View>

        <View className="gap-6">
          <TextInput
            value={summary}
            onChangeText={setSummary}
            multiline
            editable={false}
            className="bg-slate-200 px-4 py-3 min-h-40 text-xl rounded-2xl text-gray-900"
          />

          <TouchableOpacity
            onPress={generateSummary}
            disabled={loading}
            className="items-center justify-end p-4 bg-slate-700 rounded-2xl w-[280px]"
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-xl font-normal">
                {summary ? "Regenerate Summary" : " Generate Summary"}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default AISummary;
