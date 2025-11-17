import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Clock, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Courses = () => {
  const courses = [
    { id: 1, name: "Mathematics 101", instructor: "Dr. Smith", students: 32, schedule: "Mon, Wed 9:00 AM", status: "Active" },
    { id: 2, name: "Physics Advanced", instructor: "Prof. Johnson", students: 28, schedule: "Tue, Thu 10:30 AM", status: "Active" },
    { id: 3, name: "Chemistry Basics", instructor: "Dr. Williams", students: 35, schedule: "Mon, Wed 2:00 PM", status: "Active" },
    { id: 4, name: "English Literature", instructor: "Ms. Brown", students: 30, schedule: "Tue, Thu 1:00 PM", status: "Active" },
    { id: 5, name: "Computer Science", instructor: "Mr. Davis", students: 40, schedule: "Wed, Fri 11:00 AM", status: "Active" },
    { id: 6, name: "Biology Lab", instructor: "Dr. Garcia", students: 25, schedule: "Thu, Fri 3:00 PM", status: "Active" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Courses</h1>
            <p className="text-muted-foreground">Manage all academic courses</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Course
          </Button>
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{course.name}</CardTitle>
                  <Badge variant="secondary">{course.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{course.instructor}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{course.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{course.students} students enrolled</span>
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
