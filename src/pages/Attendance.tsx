import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAttendance } from "@/hooks/useAttendance";
import { useStudents } from "@/hooks/useStudents";
import { useCourses } from "@/hooks/useCourses";
import { AttendanceFormDialog } from "@/components/AttendanceFormDialog";

const Attendance = () => {
  const { attendance, isLoading } = useAttendance();
  const { students } = useStudents();
  const { courses } = useCourses();

  const getStudentName = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    return student?.name || "Unknown Student";
  };

  const getCourseName = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    return course?.name || "Unknown Course";
  };

  const todayStats = {
    total: attendance.length,
    present: attendance.filter(a => a.status === "present").length,
    absent: attendance.filter(a => a.status === "absent").length,
    rate: attendance.length > 0 
      ? `${Math.round((attendance.filter(a => a.status === "present").length / attendance.length) * 100)}%`
      : "0%"
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Attendance</h1>
            <p className="text-muted-foreground">Track and manage student attendance</p>
          </div>
          <AttendanceFormDialog />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{todayStats.total}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Present</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">{todayStats.present}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Absent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive">{todayStats.absent}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Attendance Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{todayStats.rate}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-12 text-muted-foreground">Loading attendance...</div>
            ) : attendance.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No attendance records yet</p>
                <AttendanceFormDialog />
              </div>
            ) : (
              <div className="space-y-3">
                {attendance.map((record) => (
                  <div key={record.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted transition-colors duration-200">
                    <div className="flex items-center gap-4">
                      {record.status === "present" ? (
                        <CheckCircle className="h-5 w-5 text-success" />
                      ) : record.status === "late" ? (
                        <Clock className="h-5 w-5 text-warning" />
                      ) : (
                        <XCircle className="h-5 w-5 text-destructive" />
                      )}
                      <div>
                        <p className="font-medium text-foreground">{getStudentName(record.student_id)}</p>
                        <p className="text-sm text-muted-foreground">{getCourseName(record.course_id)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={record.status === "present" ? "default" : record.status === "late" ? "secondary" : "destructive"} className="capitalize">
                        {record.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{record.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Attendance;
