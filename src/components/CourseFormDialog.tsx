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
import { useCourses } from "@/hooks/useCourses";
import { Plus } from "lucide-react";

const courseSchema = z.object({
  course_code: z.string().min(1, "Course code is required"),
  name: z.string().min(1, "Course name is required"),
  instructor: z.string().optional().or(z.literal("")),
  description: z.string().optional().or(z.literal("")),
  credits: z.coerce.number().min(1, "Credits must be at least 1").max(10, "Credits cannot exceed 10").default(3),
  schedule: z.string().optional().or(z.literal("")),
  status: z.enum(["active", "inactive", "completed"]).default("active"),
});

type CourseFormData = z.infer<typeof courseSchema>;

interface CourseFormDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const CourseFormDialog = ({ open: controlledOpen, onOpenChange }: CourseFormDialogProps = {}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;
  const { addCourse } = useCourses();
  
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      status: "active",
      credits: 3,
      instructor: "",
      description: "",
      schedule: "",
    },
  });

  const onSubmit = async (data: CourseFormData) => {
    const payload = {
      course_code: data.course_code,
      name: data.name,
      credits: data.credits,
      status: data.status,
      instructor: data.instructor || undefined,
      description: data.description || undefined,
      schedule: data.schedule || undefined,
    };
    await addCourse.mutateAsync(payload);
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {controlledOpen === undefined && (
        <DialogTrigger asChild>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Course
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Course</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="course_code">Course Code *</Label>
            <Input id="course_code" {...register("course_code")} placeholder="e.g., CS101" />
            {errors.course_code && (
              <p className="text-sm text-destructive">{errors.course_code.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Course Name *</Label>
            <Input id="name" {...register("name")} placeholder="e.g., Introduction to Computer Science" />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="instructor">Instructor</Label>
            <Input id="instructor" {...register("instructor")} placeholder="e.g., Dr. Smith" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="credits">Credits *</Label>
            <Input id="credits" type="number" {...register("credits")} min="1" max="10" />
            {errors.credits && (
              <p className="text-sm text-destructive">{errors.credits.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="schedule">Schedule</Label>
            <Input id="schedule" {...register("schedule")} placeholder="e.g., Mon, Wed 9:00 AM" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" {...register("description")} placeholder="Course description..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select defaultValue="active" onValueChange={(value) => setValue("status", value as "active" | "inactive" | "completed")}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={addCourse.isPending}>
              {addCourse.isPending ? "Adding..." : "Add Course"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
