import { supabase } from "@/lib/supabase";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ReportProps } from "./../../../type.d";

export const useInsertReport = () => {
  const queryClient = useQueryClient();
  return useMutation({
    async mutationFn(data: ReportProps) {
      const { error, data: newReport } = await supabase
        .from("reports")
        .insert({
          //   incident_type: data.incidentTypes,
          //   date: data.date,
          //   time: data.time,
          //   medium: data.medium,
          //   description: data.description,
          //   suspect_username: data.suspect_username,
          //   suspect_email: data.suspect_email,
          //   suspect_phone: data.suspect_phone,
          //   suspect_socials: data.suspect_socials,
          //   suspect_others: data.suspect_others,
          //   evidence_file: data.evidence_file,
          //   case_number: data.case_number,
          //   status: data.status,
          //   user_id: data.userId,
          incident_type: data.incidentTypes,
          date: data.date,
          time: data.time,
          medium: data.medium,
          description: data.description,
          suspect_username: data.suspect_username,
          suspect_email: data.suspect_email,
          suspect_phone: data.suspect_phone,
          suspect_socials: data.suspect_socials,
          suspect_others: data.suspect_others,
          evidence_file: data.evidence_file,
          case_number: data.case_number,
          status: data.status,
          user_id: data.userId,
        })
        .single();

      if (error) {
        console.log(error);
        throw new Error(error.message);
      }

      return newReport;
    },
    async onSuccess() {
      await queryClient.invalidateQueries({ queryKey: ["reports"] });
    },
    onError(error) {
      console.log(error);
    },
  });
};

// export default {
//   useInsertReport,
// };
