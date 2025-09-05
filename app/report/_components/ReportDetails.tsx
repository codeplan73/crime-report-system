import { ReportProps } from "@/type";
import { formatArrayValue } from "@/util/formattedArrayValues";
import React from "react";
import { ScrollView, View } from "react-native";
import TextWrapper from "./TextWrapper";

const ReportDetails = ({ report }: { report: ReportProps }) => {
  return (
    <ScrollView className="pt-6 px-4 mb-10 bg-white-100">
      <View className="gap-4">
        <View className="gap-5">
          <TextWrapper
            label="Date & Time of Incident"
            value={`${report.date} ${report.time}`}
          />
          <TextWrapper
            label="Platform(s) involved"
            value={formatArrayValue(report.medium)}
          />
          <TextWrapper label="Description" value={report.description} />
          <TextWrapper label="Suspect" value={report.suspect_username} />
          <TextWrapper label="Suspect Email" value={report.suspect_email} />
          <TextWrapper label="Suspect Email" value={report.suspect_phone} />
          <TextWrapper label="Suspect Socials" value={report.suspect_socials} />
        </View>
      </View>
    </ScrollView>
  );
};

export default ReportDetails;
