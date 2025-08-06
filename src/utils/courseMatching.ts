import { StudentData, Course } from '../types';

export const matchCourses = (studentData: StudentData, allCourses: Course[]): Course[] => {
  const { subjects, careerInterests, totalAPS } = studentData;
  
  return allCourses.filter(course => {
    // Check if student has required subjects with minimum marks
    const hasRequiredSubjects = course.requiredSubjects.every(required => {
      const studentSubject = subjects.find(s => 
        s.name.toLowerCase() === required.name.toLowerCase()
      );
      return studentSubject && studentSubject.mark >= required.minMark;
    });
    
    // If student has career interests, prioritize courses in those categories
    let matchesInterests = true;
    if (careerInterests.length > 0) {
      matchesInterests = careerInterests.some(interest => 
        course.category.toLowerCase().includes(interest.toLowerCase()) ||
        course.name.toLowerCase().includes(interest.toLowerCase()) ||
        course.description.toLowerCase().includes(interest.toLowerCase())
      );
    }
    
    // Show course if they have required subjects (regardless of APS for now)
    // This allows students to see what they're close to qualifying for
    return hasRequiredSubjects;
  }).sort((a, b) => {
    // Sort by qualification status first, then by APS requirement
    const aQualified = totalAPS >= a.minAPS;
    const bQualified = totalAPS >= b.minAPS;
    
    if (aQualified && !bQualified) return -1;
    if (!aQualified && bQualified) return 1;
    
    // If both qualified or both not qualified, sort by APS requirement (ascending)
    return a.minAPS - b.minAPS;
  });
};