-- Create students table
CREATE TABLE public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  date_of_birth DATE,
  address TEXT,
  enrollment_date DATE DEFAULT CURRENT_DATE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'graduated')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create courses table
CREATE TABLE public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  credits INTEGER NOT NULL DEFAULT 3,
  instructor TEXT,
  schedule TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create attendance table
CREATE TABLE public.attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'late', 'excused')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(student_id, course_id, date)
);

-- Create grades table
CREATE TABLE public.grades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  assignment_name TEXT NOT NULL,
  score DECIMAL(5,2) NOT NULL CHECK (score >= 0 AND score <= 100),
  max_score DECIMAL(5,2) DEFAULT 100,
  grade_letter TEXT CHECK (grade_letter IN ('A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F')),
  submission_date DATE,
  graded_date DATE DEFAULT CURRENT_DATE,
  feedback TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grades ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (allowing public access for now - can be updated later with auth)
CREATE POLICY "Allow public read access on students"
  ON public.students FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert on students"
  ON public.students FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update on students"
  ON public.students FOR UPDATE
  USING (true);

CREATE POLICY "Allow public delete on students"
  ON public.students FOR DELETE
  USING (true);

CREATE POLICY "Allow public read access on courses"
  ON public.courses FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert on courses"
  ON public.courses FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update on courses"
  ON public.courses FOR UPDATE
  USING (true);

CREATE POLICY "Allow public delete on courses"
  ON public.courses FOR DELETE
  USING (true);

CREATE POLICY "Allow public read access on attendance"
  ON public.attendance FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert on attendance"
  ON public.attendance FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update on attendance"
  ON public.attendance FOR UPDATE
  USING (true);

CREATE POLICY "Allow public delete on attendance"
  ON public.attendance FOR DELETE
  USING (true);

CREATE POLICY "Allow public read access on grades"
  ON public.grades FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert on grades"
  ON public.grades FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update on grades"
  ON public.grades FOR UPDATE
  USING (true);

CREATE POLICY "Allow public delete on grades"
  ON public.grades FOR DELETE
  USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_students_updated_at
  BEFORE UPDATE ON public.students
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_courses_updated_at
  BEFORE UPDATE ON public.courses
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_attendance_updated_at
  BEFORE UPDATE ON public.attendance
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_grades_updated_at
  BEFORE UPDATE ON public.grades
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better query performance
CREATE INDEX idx_students_email ON public.students(email);
CREATE INDEX idx_students_student_id ON public.students(student_id);
CREATE INDEX idx_courses_course_code ON public.courses(course_code);
CREATE INDEX idx_attendance_student_id ON public.attendance(student_id);
CREATE INDEX idx_attendance_course_id ON public.attendance(course_id);
CREATE INDEX idx_attendance_date ON public.attendance(date);
CREATE INDEX idx_grades_student_id ON public.grades(student_id);
CREATE INDEX idx_grades_course_id ON public.grades(course_id);