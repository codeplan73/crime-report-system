import { supabase } from "@/lib/supabase";
import { User } from "@/type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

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

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: Partial<User> & { id: string }) => {
      const { data, error } = await supabase
        .from("profiles")
        .update({
          first_name: profile.first_name,
          last_name: profile.last_name,
          avatar_url: profile.avatar_url,
        })
        .eq("id", profile.id)
        .select()
        .single();

      if (error) throw new Error(error.message);
      return data as User;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};
