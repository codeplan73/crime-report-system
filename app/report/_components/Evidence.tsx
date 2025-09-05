import { images } from "@/constants/image";
import { ReportProps } from "@/type";
import React from "react";
import { Image, ScrollView, View } from "react-native";

const Evidence = ({ report }: { report: ReportProps }) => {
  return (
    <ScrollView className="pt-6 px-4 mb-10 bg-white">
      <View className=" items-center justify-center gap-6">
        {/* <Text>🖼 Evidence for report #{report.case_number}</Text> */}

        {report.evidence_file ? (
          <Image
            source={{ uri: report.evidence_file }}
            style={{
              width: "100%",
              height: 400, // fixed numeric height
              borderRadius: 16,
            }}
            resizeMode="cover" // makes it behave like object-cover
          />
        ) : (
          <Image
            source={images.defaultCaseFile}
            style={{ width: "100%", height: 400, borderRadius: 16 }}
            className="w-full h-[400px] rounded-2xl aspect-auto object-cover"
          />
        )}
      </View>
    </ScrollView>
  );
};

export default Evidence;
