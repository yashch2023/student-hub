import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, CheckCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Attendance = () => {
  const attendanceData = [
    { id: 1, student: "Alice Johnson", course: "Mathematics 101", date: "2025-01-15", status: "Present" },
    { id: 2, student: "Bob Smith", course: "Mathematics 101", date: "2025-01-15", status: "Absent" },
    { id: 3, student: "Carol Williams", course: "Physics Advanced", date: "2025-01-15", status: "Present" },
    { id: 4, student: "David Brown", course: "Chemistry Basics", date: "2025-01-15", status: "Present" },
    { id: 5, student: "Eve Martinez", course: "Mathematics 101", date: "2025-01-14", status: "Present" },
    { id: 6, student: "Frank Wilson", course: "Physics Advanced", date: "2025-01-14", status: "Absent" },
  ];

  const todayStats = {
    total: 120,
    present: 108,
    absent: 12,
    rate: "90%"
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Attendance</h1>
            <p className="text-muted-foreground">Track and manage student attendance</p>
          </div>
          <Button className="gap-2">
            <Calendar className="h-4 w-4" />
            Mark Attendance
          </Button>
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
            <CardTitle>Recent Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attendanceData.map((record) => (
                <div key={record.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted transition-colors duration-200">
                  <div className="flex items-center gap-4">
                    {record.status === "Present" ? (
                      <CheckCircle className="h-5 w-5 text-success" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive" />
                    )}
                    <div>
                      <p className="font-medium text-foreground">{record.student}</p>
                      <p className="text-sm text-muted-foreground">{record.course}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={record.status === "Present" ? "default" : "destructive"}>
                      {record.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{record.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Attendance;
