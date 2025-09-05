import { supabase } from "@/lib/supabase";
import { User } from "@/type";
import { useQuery } from "@tanstack/react-query";

export const useGetProfiles = () => {
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("*");

      if (error) {
        throw new Error(error.message);
      }

      return (data ?? []) as User[];
    },
  });
};
