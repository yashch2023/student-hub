import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, ClipboardCheck, TrendingUp } from "lucide-react";
import { StudentFormDialog } from "@/components/StudentFormDialog";
import { CourseFormDialog } from "@/components/CourseFormDialog";
import { AttendanceFormDialog } from "@/components/AttendanceFormDialog";
import { GradeFormDialog } from "@/components/GradeFormDialog";
import { useState, useMemo } from "react";
import { useStudents } from "@/hooks/useStudents";
import { useCourses } from "@/hooks/useCourses";
import { useAttendance } from "@/hooks/useAttendance";
import { useGrades } from "@/hooks/useGrades";
import { formatDistanceToNow } from "date-fns";

const Dashboard = () => {
  const [openDialog, setOpenDialog] = useState<string | null>(null);
  const { students } = useStudents();
  const { courses } = useCourses();
  const { attendance } = useAttendance();
  const { grades } = useGrades();

  const stats = useMemo(() => {
    const totalStudents = students.length;
    const activeCourses = courses.filter(c => c.status === "active").length;
    
    const attendanceRate = attendance.length > 0
      ? Math.round((attendance.filter(a => a.status === "present").length / attendance.length) * 100)
      : 0;
    
    const averageGrade = grades.length > 0
      ? Math.round(grades.reduce((acc, g) => acc + (g.score / (g.max_score || 100)) * 100, 0) / grades.length)
      : 0;

    return [
      { title: "Total Students", value: totalStudents.toString(), icon: Users, color: "text-primary" },
      { title: "Active Courses", value: activeCourses.toString(), icon: BookOpen, color: "text-accent" },
      { title: "Attendance Rate", value: `${attendanceRate}%`, icon: ClipboardCheck, color: "text-success" },
      { title: "Average Grade", value: `${averageGrade}%`, icon: TrendingUp, color: "text-info" },
    ];
  }, [students, courses, attendance, grades]);

  const recentActivities = useMemo(() => {
    const activities: Array<{ action: string; time: string; type: string; timestamp: number }> = [];

    // Recent students (sorted by enrollment_date or created_at from db)
    const recentStudents = [...students]
      .sort((a, b) => {
        const dateA = new Date(a.enrollment_date || 0).getTime();
        const dateB = new Date(b.enrollment_date || 0).getTime();
        return dateB - dateA;
      })
      .slice(0, 3);

    recentStudents.forEach(student => {
      if (student.enrollment_date) {
        activities.push({
          action: `New student enrolled: ${student.name}`,
          time: formatDistanceToNow(new Date(student.enrollment_date), { addSuffix: true }),
          type: "success",
          timestamp: new Date(student.enrollment_date).getTime()
        });
      }
    });

    // Recent courses
    const recentCourses = [...courses]
      .slice(-2);

    recentCourses.forEach(course => {
      activities.push({
        action: `Course: ${course.name}`,
        time: "recently",
        type: "info",
        timestamp: Date.now()
      });
    });

    // Recent attendance
    const recentAttendance = [...attendance]
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return dateB - dateA;
      })
      .slice(0, 2);

    recentAttendance.forEach(record => {
      const student = students.find(s => s.id === record.student_id);
      const course = courses.find(c => c.id === record.course_id);
      if (student && course) {
        activities.push({
          action: `Attendance marked: ${student.name} - ${course.name}`,
          time: formatDistanceToNow(new Date(record.date), { addSuffix: true }),
          type: "success",
          timestamp: new Date(record.date).getTime()
        });
      }
    });

    // Sort by most recent and take top 5
    return activities
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 5);
  }, [students, courses, attendance]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your overview.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              {recentActivities.length === 0 ? (
                <p className="text-sm text-muted-foreground">No recent activity</p>
              ) : (
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div>
                        <p className="text-sm font-medium text-foreground">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      <div className={`h-2 w-2 rounded-full ${activity.type === 'success' ? 'bg-success' : 'bg-info'}`}></div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setOpenDialog("student")}
                  className="p-4 border border-border rounded-lg hover:bg-muted transition-colors duration-200 text-left"
                >
                  <Users className="h-5 w-5 text-primary mb-2" />
                  <p className="text-sm font-medium">Add Student</p>
                </button>
                <button 
                  onClick={() => setOpenDialog("course")}
                  className="p-4 border border-border rounded-lg hover:bg-muted transition-colors duration-200 text-left"
                >
                  <BookOpen className="h-5 w-5 text-accent mb-2" />
                  <p className="text-sm font-medium">New Course</p>
                </button>
                <button 
                  onClick={() => setOpenDialog("attendance")}
                  className="p-4 border border-border rounded-lg hover:bg-muted transition-colors duration-200 text-left"
                >
                  <ClipboardCheck className="h-5 w-5 text-success mb-2" />
                  <p className="text-sm font-medium">Mark Attendance</p>
                </button>
                <button 
                  onClick={() => setOpenDialog("grades")}
                  className="p-4 border border-border rounded-lg hover:bg-muted transition-colors duration-200 text-left"
                >
                  <TrendingUp className="h-5 w-5 text-info mb-2" />
                  <p className="text-sm font-medium">Enter Grades</p>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

        <StudentFormDialog 
          open={openDialog === "student"} 
          onOpenChange={(open) => !open && setOpenDialog(null)} 
        />
        <CourseFormDialog 
          open={openDialog === "course"} 
          onOpenChange={(open) => !open && setOpenDialog(null)} 
        />
        <AttendanceFormDialog 
          open={openDialog === "attendance"} 
          onOpenChange={(open) => !open && setOpenDialog(null)} 
        />
        <GradeFormDialog 
          open={openDialog === "grades"} 
          onOpenChange={(open) => !open && setOpenDialog(null)} 
        />
      </div>
    </div>
  );
};

export default Dashboard;
