import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useGrades } from "@/hooks/useGrades";
import { useStudents } from "@/hooks/useStudents";
import { useCourses } from "@/hooks/useCourses";
import { Plus } from "lucide-react";

const gradeSchema = z.object({
  student_id: z.string().min(1, "Student is required"),
  course_id: z.string().min(1, "Course is required"),
  assignment_name: z.string().min(1, "Assignment name is required"),
  score: z.coerce.number().min(0, "Score must be at least 0"),
  max_score: z.coerce.number().min(1, "Max score must be at least 1").default(100),
  grade_letter: z.string().optional().or(z.literal("")),
  feedback: z.string().optional().or(z.literal("")),
  submission_date: z.string().optional().or(z.literal("")),
  graded_date: z.string().optional().or(z.literal("")),
});

type GradeFormData = z.infer<typeof gradeSchema>;

interface GradeFormDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const GradeFormDialog = ({ open: controlledOpen, onOpenChange }: GradeFormDialogProps = {}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;
  const { addGrade } = useGrades();
  const { students } = useStudents();
  const { courses } = useCourses();
  
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<GradeFormData>({
    resolver: zodResolver(gradeSchema),
    defaultValues: {
      max_score: 100,
      graded_date: new Date().toISOString().split('T')[0],
      grade_letter: "",
      feedback: "",
      submission_date: "",
    },
  });

  const onSubmit = async (data: GradeFormData) => {
    const payload = {
      student_id: data.student_id,
      course_id: data.course_id,
      assignment_name: data.assignment_name,
      score: data.score,
      max_score: data.max_score,
      grade_letter: data.grade_letter || undefined,
      feedback: data.feedback || undefined,
      submission_date: data.submission_date || undefined,
      graded_date: data.graded_date || undefined,
    };
    await addGrade.mutateAsync(payload);
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {controlledOpen === undefined && (
        <DialogTrigger asChild>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Grade
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Grade</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="student_id">Student *</Label>
            <Select onValueChange={(value) => setValue("student_id", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select student" />
              </SelectTrigger>
              <SelectContent>
                {students.map((student) => (
                  <SelectItem key={student.id} value={student.id}>
                    {student.name} ({student.student_id})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.student_id && (
              <p className="text-sm text-destructive">{errors.student_id.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="course_id">Course *</Label>
            <Select onValueChange={(value) => setValue("course_id", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select course" />
              </SelectTrigger>
              <SelectContent>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.name} ({course.course_code})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.course_id && (
              <p className="text-sm text-destructive">{errors.course_id.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="assignment_name">Assignment Name *</Label>
            <Input id="assignment_name" {...register("assignment_name")} placeholder="e.g., Midterm Exam" />
            {errors.assignment_name && (
              <p className="text-sm text-destructive">{errors.assignment_name.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="score">Score *</Label>
              <Input id="score" type="number" {...register("score")} min="0" step="0.01" />
              {errors.score && (
                <p className="text-sm text-destructive">{errors.score.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="max_score">Max Score *</Label>
              <Input id="max_score" type="number" {...register("max_score")} min="1" />
              {errors.max_score && (
                <p className="text-sm text-destructive">{errors.max_score.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="grade_letter">Letter Grade</Label>
            <Input id="grade_letter" {...register("grade_letter")} placeholder="e.g., A, B+, C" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="submission_date">Submission Date</Label>
              <Input id="submission_date" type="date" {...register("submission_date")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="graded_date">Graded Date</Label>
              <Input id="graded_date" type="date" {...register("graded_date")} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="feedback">Feedback</Label>
            <Textarea id="feedback" {...register("feedback")} placeholder="Feedback for the student..." />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={addGrade.isPending}>
              {addGrade.isPending ? "Adding..." : "Add Grade"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
