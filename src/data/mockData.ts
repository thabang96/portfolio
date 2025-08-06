import { Course } from '../types';

export const MOCK_COURSES: Course[] = [
  // University of Cape Town
  {
    id: 'uct-med-001',
    name: 'Bachelor of Medicine and Surgery (MBChB)',
    university: 'University of Cape Town',
    faculty: 'Faculty of Health Sciences',
    minAPS: 42,
    requiredSubjects: [
      { name: 'English', minMark: 70 },
      { name: 'Mathematics', minMark: 70 },
      { name: 'Physical Sciences', minMark: 70 },
      { name: 'Life Sciences', minMark: 70 }
    ],
    description: 'A comprehensive 6-year medical degree preparing students for a career in medicine.',
    duration: '6 years',
    applicationUrl: 'https://www.uct.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R87,000 per year',
    category: 'Medicine & Health Sciences'
  },
  {
    id: 'uct-eng-001',
    name: 'Bachelor of Science in Engineering (Mechanical)',
    university: 'University of Cape Town',
    faculty: 'Faculty of Engineering',
    minAPS: 35,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 70 },
      { name: 'Physical Sciences', minMark: 70 }
    ],
    description: 'Comprehensive mechanical engineering program covering design, manufacturing, and systems.',
    duration: '4 years',
    applicationUrl: 'https://www.uct.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R65,000 per year',
    category: 'Engineering'
  },
  {
    id: 'uct-com-001',
    name: 'Bachelor of Commerce',
    university: 'University of Cape Town',
    faculty: 'Faculty of Commerce',
    minAPS: 32,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 60 }
    ],
    description: 'Flexible commerce degree with specializations in accounting, finance, marketing, and management.',
    duration: '3 years',
    applicationUrl: 'https://www.uct.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R58,000 per year',
    category: 'Business & Commerce'
  },

  // University of the Witwatersrand
  {
    id: 'wits-eng-001',
    name: 'Bachelor of Science in Engineering (Electrical)',
    university: 'University of the Witwatersrand',
    faculty: 'Faculty of Engineering',
    minAPS: 36,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 70 },
      { name: 'Physical Sciences', minMark: 70 }
    ],
    description: 'Electrical engineering program focusing on power systems, electronics, and telecommunications.',
    duration: '4 years',
    applicationUrl: 'https://www.wits.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R68,000 per year',
    category: 'Engineering'
  },
  {
    id: 'wits-med-001',
    name: 'Bachelor of Medicine and Surgery (MBBCh)',
    university: 'University of the Witwatersrand',
    faculty: 'Faculty of Health Sciences',
    minAPS: 41,
    requiredSubjects: [
      { name: 'English', minMark: 70 },
      { name: 'Mathematics', minMark: 70 },
      { name: 'Physical Sciences', minMark: 70 },
      { name: 'Life Sciences', minMark: 70 }
    ],
    description: 'Six-year medical degree with clinical training at world-class facilities.',
    duration: '6 years',
    applicationUrl: 'https://www.wits.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R89,000 per year',
    category: 'Medicine & Health Sciences'
  },
  {
    id: 'wits-law-001',
    name: 'Bachelor of Laws (LLB)',
    university: 'University of the Witwatersrand',
    faculty: 'Faculty of Law',
    minAPS: 33,
    requiredSubjects: [
      { name: 'English', minMark: 65 }
    ],
    description: 'Four-year undergraduate law degree covering all areas of South African law.',
    duration: '4 years',
    applicationUrl: 'https://www.wits.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R55,000 per year',
    category: 'Law & Legal Studies'
  },

  // University of Pretoria
  {
    id: 'up-vet-001',
    name: 'Bachelor of Veterinary Science (BVSc)',
    university: 'University of Pretoria',
    faculty: 'Faculty of Veterinary Science',
    minAPS: 38,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 70 },
      { name: 'Physical Sciences', minMark: 70 },
      { name: 'Life Sciences', minMark: 70 }
    ],
    description: 'Six-year veterinary science degree with extensive practical training.',
    duration: '6 years',
    applicationUrl: 'https://www.up.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R78,000 per year',
    category: 'Agriculture & Veterinary Science'
  },
  {
    id: 'up-eng-001',
    name: 'Bachelor of Engineering (Chemical)',
    university: 'University of Pretoria',
    faculty: 'Faculty of Engineering',
    minAPS: 34,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 70 },
      { name: 'Physical Sciences', minMark: 70 }
    ],
    description: 'Chemical engineering program focusing on process design and optimization.',
    duration: '4 years',
    applicationUrl: 'https://www.up.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R66,000 per year',
    category: 'Engineering'
  },
  {
    id: 'up-it-001',
    name: 'Bachelor of Information Technology',
    university: 'University of Pretoria',
    faculty: 'Faculty of Engineering',
    minAPS: 30,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 60 }
    ],
    description: 'Comprehensive IT degree covering software development, networking, and systems analysis.',
    duration: '3 years',
    applicationUrl: 'https://www.up.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R52,000 per year',
    category: 'Information Technology'
  },

  // University of Johannesburg
  {
    id: 'uj-arch-001',
    name: 'Bachelor of Architecture Studies',
    university: 'University of Johannesburg',
    faculty: 'Faculty of Art, Design & Architecture',
    minAPS: 32,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 60 }
    ],
    description: 'Professional architecture degree combining design, technology, and sustainability.',
    duration: '5 years',
    applicationUrl: 'https://www.uj.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R48,000 per year',
    category: 'Architecture & Built Environment'
  },
  {
    id: 'uj-edu-001',
    name: 'Bachelor of Education (Foundation Phase)',
    university: 'University of Johannesburg',
    faculty: 'Faculty of Education',
    minAPS: 28,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 50 }
    ],
    description: 'Teacher training program for foundation phase education (Grades R-3).',
    duration: '4 years',
    applicationUrl: 'https://www.uj.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R38,000 per year',
    category: 'Education'
  },

  // Stellenbosch University
  {
    id: 'sun-wine-001',
    name: 'Bachelor of Science in Viticulture and Oenology',
    university: 'Stellenbosch University',
    faculty: 'Faculty of AgriSciences',
    minAPS: 30,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 60 },
      { name: 'Physical Sciences', minMark: 60 }
    ],
    description: 'Specialized degree in wine production, grape growing, and wine business management.',
    duration: '4 years',
    applicationUrl: 'https://www.sun.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R45,000 per year',
    category: 'Agriculture & Veterinary Science'
  },
  {
    id: 'sun-med-001',
    name: 'Bachelor of Medicine and Surgery (MBChB)',
    university: 'Stellenbosch University',
    faculty: 'Faculty of Medicine and Health Sciences',
    minAPS: 40,
    requiredSubjects: [
      { name: 'English', minMark: 70 },
      { name: 'Mathematics', minMark: 70 },
      { name: 'Physical Sciences', minMark: 70 },
      { name: 'Life Sciences', minMark: 70 }
    ],
    description: 'Six-year medical degree with innovative curriculum and excellent clinical training.',
    duration: '6 years',
    applicationUrl: 'https://www.sun.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R85,000 per year',
    category: 'Medicine & Health Sciences'
  },

  // University of KwaZulu-Natal
  {
    id: 'ukzn-agri-001',
    name: 'Bachelor of Science in Agriculture',
    university: 'University of KwaZulu-Natal',
    faculty: 'Faculty of Science and Agriculture',
    minAPS: 28,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 50 },
      { name: 'Life Sciences', minMark: 60 }
    ],
    description: 'Comprehensive agricultural science degree covering crop production, animal science, and agribusiness.',
    duration: '4 years',
    applicationUrl: 'https://www.ukzn.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R42,000 per year',
    category: 'Agriculture & Veterinary Science'
  },
  {
    id: 'ukzn-psych-001',
    name: 'Bachelor of Social Science (Psychology)',
    university: 'University of KwaZulu-Natal',
    faculty: 'Faculty of Humanities',
    minAPS: 29,
    requiredSubjects: [
      { name: 'English', minMark: 60 },
      { name: 'Mathematics', minMark: 50 }
    ],
    description: 'Psychology-focused social science degree with research and practical components.',
    duration: '3 years',
    applicationUrl: 'https://www.ukzn.ac.za/apply',
    applicationDeadline: '30 September 2025',
    fees: 'R40,000 per year',
    category: 'Social Sciences'
  }
];