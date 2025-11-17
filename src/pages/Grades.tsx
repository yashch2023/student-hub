import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Grades = () => {
  const gradeData = [
    { id: 1, student: "Alice Johnson", course: "Mathematics 101", grade: "A", score: 95, trend: "up" },
    { id: 2, student: "Bob Smith", course: "Physics Advanced", grade: "B+", score: 87, trend: "up" },
    { id: 3, student: "Carol Williams", course: "Chemistry Basics", grade: "A-", score: 92, trend: "down" },
    { id: 4, student: "David Brown", course: "English Literature", grade: "B", score: 85, trend: "up" },
    { id: 5, student: "Eve Martinez", course: "Computer Science", grade: "A+", score: 98, trend: "up" },
    { id: 6, student: "Frank Wilson", course: "Biology Lab", grade: "B-", score: 82, trend: "down" },
  ];

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "bg-success text-success-foreground";
    if (grade.startsWith("B")) return "bg-info text-info-foreground";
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
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Grade
          </Button>
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search grades..."
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-4">
          {gradeData.map((record) => (
            <Card key={record.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6 flex-1">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground text-lg">{record.student}</h3>
                      <p className="text-sm text-muted-foreground">{record.course}</p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-1">Score</p>
                        <p className="text-2xl font-bold text-foreground">{record.score}%</p>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-1">Grade</p>
                        <Badge className={getGradeColor(record.grade)}>
                          {record.grade}
                        </Badge>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-1">Trend</p>
                        {record.trend === "up" ? (
                          <TrendingUp className="h-6 w-6 text-success mx-auto" />
                        ) : (
                          <TrendingDown className="h-6 w-6 text-destructive mx-auto" />
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm">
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

export default Grades;
