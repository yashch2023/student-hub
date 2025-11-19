import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useGrades } from "@/hooks/useGrades";
import { useStudents } from "@/hooks/useStudents";
import { useCourses } from "@/hooks/useCourses";
import { GradeFormDialog } from "@/components/GradeFormDialog";
import { useState } from "react";

const Grades = () => {
  const { grades, isLoading } = useGrades();
  const { students } = useStudents();
  const { courses } = useCourses();
  const [searchQuery, setSearchQuery] = useState("");

  const getStudentName = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    return student?.name || "Unknown Student";
  };

  const getCourseName = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    return course?.name || "Unknown Course";
  };

  const filteredGrades = grades.filter((grade) => {
    const studentName = getStudentName(grade.student_id);
    const courseName = getCourseName(grade.course_id);
    return studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
           courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
           grade.assignment_name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getGradeColor = (grade: string | null | undefined) => {
    if (!grade) return "bg-muted text-muted-foreground";
    if (grade.startsWith("A")) return "bg-success text-success-foreground";
    if (grade.startsWith("B")) return "bg-primary text-primary-foreground";
    return "bg-warning text-warning-foreground";
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Grades</h1>
            <p className="text-muted-foreground">View and manage student grades</p>
          </div>
          <GradeFormDialog />
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search grades..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading grades...</div>
        ) : filteredGrades.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              {searchQuery ? "No grades found matching your search" : "No grades yet"}
            </p>
            {!searchQuery && <GradeFormDialog />}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredGrades.map((record) => {
              const percentage = record.max_score ? Math.round((record.score / record.max_score) * 100) : 0;
              return (
                <Card key={record.id} className="hover:shadow-lg transition-shadow duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6 flex-1">
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground text-lg">{getStudentName(record.student_id)}</h3>
                          <p className="text-sm text-muted-foreground">{getCourseName(record.course_id)}</p>
                          <p className="text-xs text-muted-foreground mt-1">{record.assignment_name}</p>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-1">Score</p>
                            <p className="text-2xl font-bold text-foreground">{record.score}/{record.max_score}</p>
                            <p className="text-xs text-muted-foreground">{percentage}%</p>
                          </div>
                          
                          {record.grade_letter && (
                            <div className="text-center">
                              <p className="text-sm text-muted-foreground mb-1">Grade</p>
                              <Badge className={getGradeColor(record.grade_letter)}>
                                {record.grade_letter}
                              </Badge>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Grades;
