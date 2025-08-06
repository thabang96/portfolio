import React, { useState, useMemo } from 'react';
import { ArrowLeft, ExternalLink, Filter, Search, BookOpen, Clock, DollarSign, MapPin } from 'lucide-react';
import { StudentData, Course } from '../types';
import { matchCourses } from '../utils/courseMatching';
import { MOCK_COURSES } from '../data/mockData';

interface ResultsPageProps {
  studentData: StudentData;
  onBack: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ studentData, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const matchedCourses = useMemo(() => {
    return matchCourses(studentData, MOCK_COURSES);
  }, [studentData]);

  const filteredCourses = useMemo(() => {
    return matchedCourses.filter(course => {
      const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesUniversity = !selectedUniversity || course.university === selectedUniversity;
      const matchesCategory = !selectedCategory || course.category === selectedCategory;
      
      return matchesSearch && matchesUniversity && matchesCategory;
    });
  }, [matchedCourses, searchTerm, selectedUniversity, selectedCategory]);

  const universities = [...new Set(matchedCourses.map(course => course.university))];
  const categories = [...new Set(matchedCourses.map(course => course.category))];

  const qualifiedCount = matchedCourses.filter(course => studentData.totalAPS >= course.minAPS).length;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Form</span>
          </button>
          
          <div className="text-right">
            <div className="text-3xl font-bold text-green-600">{studentData.totalAPS}</div>
            <div className="text-sm text-gray-600">Your APS Score</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl">
            <div className="text-2xl font-bold text-green-700">{qualifiedCount}</div>
            <div className="text-green-600">Courses You Qualify For</div>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
            <div className="text-2xl font-bold text-blue-700">{matchedCourses.length}</div>
            <div className="text-blue-600">Total Matching Courses</div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl">
            <div className="text-2xl font-bold text-purple-700">{universities.length}</div>
            <div className="text-purple-600">Universities Available</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search courses, universities, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
              />
            </div>
          </div>
          
          <select
            value={selectedUniversity}
            onChange={(e) => setSelectedUniversity(e.target.value)}
            className="px-4 py-3 rounded-xl border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
          >
            <option value="">All Universities</option>
            {universities.map(university => (
              <option key={university} value={university}>{university}</option>
            ))}
          </select>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 rounded-xl border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-6">
        {filteredCourses.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-gray-400 mb-4">
              <BookOpen className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or go back to update your information.</p>
          </div>
        ) : (
          filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} studentAPS={studentData.totalAPS} />
          ))
        )}
      </div>
    </div>
  );
};

interface CourseCardProps {
  course: Course;
  studentAPS: number;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, studentAPS }) => {
  const isQualified = studentAPS >= course.minAPS;
  const apsGap = course.minAPS - studentAPS;

  const getUniversityColor = (university: string) => {
    const colors: { [key: string]: string } = {
      'University of Cape Town': 'from-blue-600 to-blue-700',
      'University of the Witwatersrand': 'from-yellow-600 to-yellow-700',
      'University of Pretoria': 'from-purple-600 to-purple-700',
      'University of Johannesburg': 'from-orange-600 to-orange-700',
      'Stellenbosch University': 'from-red-600 to-red-700',
      'University of KwaZulu-Natal': 'from-green-600 to-green-700',
    };
    return colors[university] || 'from-gray-600 to-gray-700';
  };

  return (
    <div className={`bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-200 hover:shadow-2xl ${
      isQualified ? 'border-l-4 border-green-500' : 'border-l-4 border-orange-400'
    }`}>
      <div className="p-8">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-3">
              <div className={`bg-gradient-to-r ${getUniversityColor(course.university)} text-white px-3 py-1 rounded-full text-sm font-medium`}>
                {course.university}
              </div>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                {course.category}
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.name}</h3>
            <p className="text-gray-600 mb-4">{course.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock className="h-4 w-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <DollarSign className="h-4 w-4" />
                <span>{course.fees}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{course.faculty}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 lg:mt-0 lg:ml-8 text-right">
            <div className="mb-4">
              <div className={`text-3xl font-bold ${isQualified ? 'text-green-600' : 'text-orange-600'}`}>
                {course.minAPS}
              </div>
              <div className="text-sm text-gray-600">Min. APS Required</div>
            </div>
            
            {isQualified ? (
              <div className="bg-green-100 text-green-800 px-4 py-2 rounded-xl font-semibold">
                ✓ You Qualify!
              </div>
            ) : (
              <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-xl font-semibold">
                Need {apsGap} more points
              </div>
            )}
          </div>
        </div>

        {/* Required Subjects */}
        {course.requiredSubjects.length > 0 && (
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3">Required Subjects:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {course.requiredSubjects.map((req, index) => (
                <div key={index} className="bg-gray-50 px-3 py-2 rounded-lg">
                  <div className="font-medium text-gray-900">{req.name}</div>
                  <div className="text-sm text-gray-600">Min: {req.minMark}%</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={course.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
              isQualified
                ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800'
                : 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700'
            }`}
          >
            <span>{isQualified ? 'Apply Now' : 'View Requirements'}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
          
          <button className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
            Save for Later
          </button>
        </div>
        
        <div className="mt-4 text-sm text-gray-500 text-center">
          Application Deadline: {course.applicationDeadline}
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;