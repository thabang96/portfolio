export interface Subject {
  name: string;
  level: 'Higher Grade' | 'Standard Grade' | 'Mathematics' | 'Mathematical Literacy';
  mark: number;
  points: number;
}

export interface StudentData {
  subjects: Subject[];
  careerInterests: string[];
  totalAPS: number;
}

export interface Course {
  id: string;
  name: string;
  university: string;
  faculty: string;
  minAPS: number;
  requiredSubjects: RequiredSubject[];
  description: string;
  duration: string;
  applicationUrl: string;
  applicationDeadline: string;
  fees: string;
  category: string;
}

export interface RequiredSubject {
  name: string;
  minMark: number;
  level?: string;
}

export interface University {
  name: string;
  shortName: string;
  logo: string;
  color: string;
  courses: Course[];
}