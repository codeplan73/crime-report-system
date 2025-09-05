import { supabase } from "@/lib/supabase";
import { useAuth } from "@/providers/AuthProvider";
import { ReportDetails, ReportProps } from "@/type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useInsertReport = () => {
  const queryClient = useQueryClient();
  return useMutation({
    async mutationFn(data: ReportProps) {
      const { error, data: newReport } = await supabase
        .from("reports")
        .insert({
          incident_type: data.incident_type,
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
          reporter_name: data.reporter_name,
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

export const useGetUserReports = () => {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: ["reports"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reports")
        .select("*")
        .eq("user_id", userId);

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
  });
};
export const useGetReports = () => {
  return useQuery({
    queryKey: ["reports"],
    queryFn: async () => {
      const { data, error } = await supabase.from("reports").select("*");

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
  });
};

export const useReportDetails = (id: number) => {
  return useQuery<ReportDetails>({
    queryKey: ["report", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reports")
        .select("*, report_timeline(*)")
        .eq("id", id)
        .single();

      if (error || !data) throw new Error(error?.message || "Report not found");

      return data as ReportDetails;
    },
  });
};

export const useUpdateReportStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    async mutationFn({ id, status }: { id: number; status: string }) {
      const { data, error } = await supabase
        .from("reports")
        .update({ status }) // ✅ fix here
        .eq("id", id)
        .select();

      if (error) {
        throw error;
      }

      return data;
    },

    async onSuccess() {
      await queryClient.invalidateQueries({ queryKey: ["reports"] });
    },
    onError(error) {
      console.log("Update Error:", error);
    },
  });
};
