import { NavLink } from "@/components/NavLink";
import { GraduationCap, Users, BookOpen, ClipboardCheck, BarChart3 } from "lucide-react";

const Navbar = () => {
  const navItems = [
    { to: "/", icon: BarChart3, label: "Dashboard" },
    { to: "/students", icon: Users, label: "Students" },
    { to: "/courses", icon: BookOpen, label: "Courses" },
    { to: "/attendance", icon: ClipboardCheck, label: "Attendance" },
    { to: "/grades", icon: GraduationCap, label: "Grades" },
  ];

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-foreground">EduManage</h1>
          </div>
          
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
                activeClassName="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground font-medium"
              >
                <item.icon className="h-4 w-4" />
                <span className="text-sm">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
