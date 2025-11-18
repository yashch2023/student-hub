import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface Grade {
  id: string;
  student_id: string;
  course_id: string;
  assignment_name: string;
  score: number;
  max_score: number;
  grade_letter?: string;
  submission_date?: string;
  graded_date?: string;
  feedback?: string;
}

export const useGrades = () => {
  const queryClient = useQueryClient();

  const { data: grades = [], isLoading } = useQuery({
    queryKey: ["grades"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("grades")
        .select("*")
        .order("graded_date", { ascending: false });
      
      if (error) throw error;
      return data as Grade[];
    },
  });

  const addGrade = useMutation({
    mutationFn: async (grade: Omit<Grade, "id">) => {
      const { data, error } = await supabase
        .from("grades")
        .insert(grade)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["grades"] });
      toast.success("Grade added successfully");
    },
    onError: (error) => {
      toast.error("Failed to add grade: " + error.message);
    },
  });

  const updateGrade = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Grade> & { id: string }) => {
      const { data, error } = await supabase
        .from("grades")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["grades"] });
      toast.success("Grade updated successfully");
    },
    onError: (error) => {
      toast.error("Failed to update grade: " + error.message);
    },
  });

  const deleteGrade = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("grades")
        .delete()
        .eq("id", id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["grades"] });
      toast.success("Grade deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete grade: " + error.message);
    },
  });

  return {
    grades,
    isLoading,
    addGrade,
    updateGrade,
    deleteGrade,
  };
};
