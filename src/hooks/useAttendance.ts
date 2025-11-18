import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface Attendance {
  id: string;
  student_id: string;
  course_id: string;
  date: string;
  status: "present" | "absent" | "late" | "excused";
  notes?: string;
}

export const useAttendance = () => {
  const queryClient = useQueryClient();

  const { data: attendance = [], isLoading } = useQuery({
    queryKey: ["attendance"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("attendance")
        .select("*")
        .order("date", { ascending: false });
      
      if (error) throw error;
      return data as Attendance[];
    },
  });

  const addAttendance = useMutation({
    mutationFn: async (record: Omit<Attendance, "id">) => {
      const { data, error } = await supabase
        .from("attendance")
        .insert(record)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attendance"] });
      toast.success("Attendance recorded successfully");
    },
    onError: (error) => {
      toast.error("Failed to record attendance: " + error.message);
    },
  });

  const updateAttendance = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Attendance> & { id: string }) => {
      const { data, error } = await supabase
        .from("attendance")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attendance"] });
      toast.success("Attendance updated successfully");
    },
    onError: (error) => {
      toast.error("Failed to update attendance: " + error.message);
    },
  });

  const deleteAttendance = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("attendance")
        .delete()
        .eq("id", id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attendance"] });
      toast.success("Attendance deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete attendance: " + error.message);
    },
  });

  return {
    attendance,
    isLoading,
    addAttendance,
    updateAttendance,
    deleteAttendance,
  };
};
