import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Mail, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Students = () => {
  const students = [
    { id: 1, name: "Alice Johnson", email: "alice@school.edu", phone: "(555) 123-4567", grade: "A", status: "Active" },
    { id: 2, name: "Bob Smith", email: "bob@school.edu", phone: "(555) 234-5678", grade: "B+", status: "Active" },
    { id: 3, name: "Carol Williams", email: "carol@school.edu", phone: "(555) 345-6789", grade: "A-", status: "Active" },
    { id: 4, name: "David Brown", email: "david@school.edu", phone: "(555) 456-7890", grade: "B", status: "Active" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Students</h1>
            <p className="text-muted-foreground">Manage your student directory</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Student
          </Button>
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {students.map((student) => (
            <Card key={student.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{student.name}</CardTitle>
                  <Badge variant="secondary">{student.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>{student.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{student.phone}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-border">
                    <span className="text-sm font-medium text-foreground">Average Grade</span>
                    <Badge className="bg-success text-success-foreground">{student.grade}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Students;
