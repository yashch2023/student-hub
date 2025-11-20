import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, ClipboardCheck, TrendingUp } from "lucide-react";
import { StudentFormDialog } from "@/components/StudentFormDialog";
import { CourseFormDialog } from "@/components/CourseFormDialog";
import { AttendanceFormDialog } from "@/components/AttendanceFormDialog";
import { GradeFormDialog } from "@/components/GradeFormDialog";
import { useState } from "react";

const Dashboard = () => {
  const [openDialog, setOpenDialog] = useState<string | null>(null);

  const stats = [
    { title: "Total Students", value: "1,234", icon: Users, color: "text-primary" },
    { title: "Active Courses", value: "48", icon: BookOpen, color: "text-accent" },
    { title: "Attendance Rate", value: "92%", icon: ClipboardCheck, color: "text-success" },
    { title: "Average Grade", value: "85%", icon: TrendingUp, color: "text-info" },
  ];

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
              <div className="space-y-4">
                {[
                  { action: "New student enrolled", time: "2 hours ago", type: "success" },
                  { action: "Course updated: Mathematics 101", time: "5 hours ago", type: "info" },
                  { action: "Attendance marked for Class A", time: "1 day ago", type: "success" },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-medium text-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                    <div className={`h-2 w-2 rounded-full ${activity.type === 'success' ? 'bg-success' : 'bg-info'}`}></div>
                  </div>
                ))}
              </div>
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
