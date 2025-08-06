import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import StudentForm from './components/StudentForm';
import ResultsPage from './components/ResultsPage';
import { StudentData } from './types';

function App() {
  const [currentStep, setCurrentStep] = useState<'form' | 'results'>('form');
  const [studentData, setStudentData] = useState<StudentData | null>(null);

  const handleFormSubmit = (data: StudentData) => {
    setStudentData(data);
    setCurrentStep('results');
  };

  const handleBack = () => {
    setCurrentStep('form');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-xl">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                SA University Qualification Checker
              </h1>
              <p className="text-sm text-gray-600">Find your perfect course match</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentStep === 'form' ? (
          <StudentForm onSubmit={handleFormSubmit} />
        ) : (
          <ResultsPage studentData={studentData!} onBack={handleBack} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2025 SA University Qualification Checker. Helping students find their path to higher education.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;