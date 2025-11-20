import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAttendance } from "@/hooks/useAttendance";
import { useStudents } from "@/hooks/useStudents";
import { useCourses } from "@/hooks/useCourses";
import { Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";

const attendanceSchema = z.object({
  student_id: z.string().min(1, "Student is required"),
  course_id: z.string().min(1, "Course is required"),
  date: z.string().min(1, "Date is required"),
  status: z.enum(["present", "absent", "late", "excused"]),
  notes: z.string().optional().or(z.literal("")),
});

type AttendanceFormData = z.infer<typeof attendanceSchema>;

interface AttendanceFormDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const AttendanceFormDialog = ({ open: controlledOpen, onOpenChange }: AttendanceFormDialogProps = {}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;
  const { addAttendance } = useAttendance();
  const { students } = useStudents();
  const { courses } = useCourses();
  
  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<AttendanceFormData>({
    resolver: zodResolver(attendanceSchema),
    defaultValues: {
      status: "present",
      date: new Date().toISOString().split('T')[0],
      notes: "",
    },
  });

  const onSubmit = async (data: AttendanceFormData) => {
    const payload = {
      student_id: data.student_id,
      course_id: data.course_id,
      date: data.date,
      status: data.status,
      notes: data.notes || undefined,
    };
    await addAttendance.mutateAsync(payload);
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {controlledOpen === undefined && (
        <DialogTrigger asChild>
          <Button className="gap-2">
            <Calendar className="h-4 w-4" />
            Mark Attendance
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Mark Attendance</DialogTitle>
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
            <Label htmlFor="date">Date *</Label>
            <Input id="date" type="date" {...register("date")} />
            {errors.date && (
              <p className="text-sm text-destructive">{errors.date.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status *</Label>
            <Select defaultValue="present" onValueChange={(value) => setValue("status", value as "present" | "absent" | "late" | "excused")}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="present">Present</SelectItem>
                <SelectItem value="absent">Absent</SelectItem>
                <SelectItem value="late">Late</SelectItem>
                <SelectItem value="excused">Excused</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" {...register("notes")} placeholder="Optional notes..." />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={addAttendance.isPending}>
              {addAttendance.isPending ? "Saving..." : "Save Attendance"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
