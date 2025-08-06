import React, { useState } from 'react';
import { ChevronRight, Plus, Trash2, Calculator } from 'lucide-react';
import { StudentData, Subject } from '../types';
import { calculateAPS, getSubjectPoints } from '../utils/apsCalculator';
import { SUBJECTS, CAREER_INTERESTS } from '../data/constants';

interface StudentFormProps {
  onSubmit: (data: StudentData) => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ onSubmit }) => {
  const [subjects, setSubjects] = useState<Subject[]>([
    { name: 'English', level: 'Higher Grade', mark: 0, points: 0 }
  ]);
  const [careerInterests, setCareerInterests] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(1);

  const addSubject = () => {
    setSubjects([...subjects, { name: 'Mathematics', level: 'Mathematics', mark: 0, points: 0 }]);
  };

  const removeSubject = (index: number) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((_, i) => i !== index));
    }
  };

  const updateSubject = (index: number, field: keyof Subject, value: any) => {
    const updated = subjects.map((subject, i) => {
      if (i === index) {
        const updatedSubject = { ...subject, [field]: value };
        if (field === 'mark') {
          updatedSubject.points = getSubjectPoints(updatedSubject.name, value);
        }
        return updatedSubject;
      }
      return subject;
    });
    setSubjects(updated);
  };

  const toggleCareerInterest = (interest: string) => {
    setCareerInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = () => {
    const totalAPS = calculateAPS(subjects);
    onSubmit({
      subjects,
      careerInterests,
      totalAPS
    });
  };

  const isValidForm = subjects.every(s => s.mark > 0) && subjects.length >= 6;
  const currentAPS = calculateAPS(subjects);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
          <span>Step {currentStep} of 3</span>
          <span>{Math.round((currentStep / 3) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-600 to-green-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(currentStep / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {currentStep === 1 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Matric Subjects & Marks</h2>
            <p className="text-gray-600">Enter your final matric results to calculate your APS score</p>
          </div>

          <div className="space-y-4 mb-6">
            {subjects.map((subject, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4 transition-all hover:bg-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <select
                      value={subject.name}
                      onChange={(e) => updateSubject(index, 'name', e.target.value)}
                      className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                    >
                      {SUBJECTS.map(subj => (
                        <option key={subj} value={subj}>{subj}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                    <select
                      value={subject.level}
                      onChange={(e) => updateSubject(index, 'level', e.target.value)}
                      className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                    >
                      <option value="Higher Grade">Higher Grade</option>
                      <option value="Standard Grade">Standard Grade</option>
                      {subject.name === 'Mathematics' && <option value="Mathematics">Mathematics</option>}
                      {subject.name === 'Mathematical Literacy' && <option value="Mathematical Literacy">Mathematical Literacy</option>}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mark (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={subject.mark || ''}
                      onChange={(e) => updateSubject(index, 'mark', parseInt(e.target.value) || 0)}
                      className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                      placeholder="0"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-center">
                      <span className="text-sm text-gray-600">APS Points</span>
                      <div className="text-lg font-bold text-blue-600">{subject.points}</div>
                    </div>
                    {subjects.length > 1 && (
                      <button
                        onClick={() => removeSubject(index)}
                        className="text-red-500 hover:text-red-700 p-1 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mb-6">
            <button
              onClick={addSubject}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Subject</span>
            </button>
            
            <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-xl">
              <div className="flex items-center space-x-2">
                <Calculator className="h-5 w-5" />
                <span className="font-medium">Total APS: {currentAPS}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setCurrentStep(2)}
            disabled={!isValidForm}
            className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <span>Continue to Career Interests</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {currentStep === 2 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Career Interests</h2>
            <p className="text-gray-600">Select your areas of interest to get more targeted course recommendations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {CAREER_INTERESTS.map((interest) => (
              <button
                key={interest}
                onClick={() => toggleCareerInterest(interest)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                  careerInterests.includes(interest)
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <div className="font-medium">{interest}</div>
              </button>
            ))}
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => setCurrentStep(1)}
              className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setCurrentStep(3)}
              className="flex-1 bg-gradient-to-r from-blue-600 to-green-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-green-700 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <span>Review & Submit</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Review Your Information</h2>
            <p className="text-gray-600">Please confirm your details before finding your course matches</p>
          </div>

          <div className="space-y-6 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Subjects & Marks</h3>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {subjects.map((subject, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-700">{subject.name} ({subject.level})</span>
                      <div className="text-right">
                        <span className="font-medium">{subject.mark}%</span>
                        <span className="text-blue-600 ml-2">({subject.points} pts)</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 mt-4 pt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total APS Score:</span>
                    <span className="text-green-600">{currentAPS}</span>
                  </div>
                </div>
              </div>
            </div>

            {careerInterests.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Career Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {careerInterests.map((interest) => (
                    <span
                      key={interest}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => setCurrentStep(2)}
              className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-blue-600 to-green-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-green-700 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <span>Find My Courses</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentForm;