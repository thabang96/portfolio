import { Subject } from '../types';

export const getSubjectPoints = (subjectName: string, mark: number): number => {
  if (mark < 30) return 1;
  if (mark < 40) return 2;
  if (mark < 50) return 3;
  if (mark < 60) return 4;
  if (mark < 70) return 5;
  if (mark < 80) return 6;
  return 7;
};

export const calculateAPS = (subjects: Subject[]): number => {
  // APS is calculated using the best 6 subjects, including English and Mathematics/Math Lit
  const sortedSubjects = [...subjects].sort((a, b) => b.points - a.points);
  
  // Ensure English is included
  const englishSubject = subjects.find(s => s.name === 'English');
  const mathSubject = subjects.find(s => s.name === 'Mathematics' || s.name === 'Mathematical Literacy');
  
  let apsSubjects = [];
  
  // Add English (mandatory)
  if (englishSubject) {
    apsSubjects.push(englishSubject);
  }
  
  // Add Mathematics or Math Lit (mandatory)
  if (mathSubject && mathSubject !== englishSubject) {
    apsSubjects.push(mathSubject);
  }
  
  // Add remaining subjects to make up 6 total
  for (const subject of sortedSubjects) {
    if (apsSubjects.length >= 6) break;
    if (!apsSubjects.includes(subject)) {
      apsSubjects.push(subject);
    }
  }
  
  return apsSubjects.reduce((total, subject) => total + subject.points, 0);
};