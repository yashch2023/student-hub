import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Clock, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useCourses } from "@/hooks/useCourses";
import { CourseFormDialog } from "@/components/CourseFormDialog";
import { useState } from "react";

const Courses = () => {
  const { courses, isLoading } = useCourses();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.course_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (course.instructor && course.instructor.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Courses</h1>
            <p className="text-muted-foreground">Manage all academic courses</p>
          </div>
          <CourseFormDialog />
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading courses...</div>
        ) : filteredCourses.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              {searchQuery ? "No courses found matching your search" : "No courses yet"}
            </p>
            {!searchQuery && <CourseFormDialog />}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{course.name}</CardTitle>
                    <Badge variant="secondary" className="capitalize">{course.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{course.instructor || "No instructor assigned"}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {course.schedule && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{course.schedule}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center pt-3 border-t border-border">
                      <span className="text-sm font-medium text-foreground">Credits</span>
                      <Badge variant="outline">{course.credits}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-foreground">Code</span>
                      <Badge variant="outline">{course.course_code}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
