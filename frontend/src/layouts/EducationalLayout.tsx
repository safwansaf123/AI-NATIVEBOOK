import React from 'react';
import DynamicNav from '../components/navigation/DynamicNav';

interface EducationalLayoutProps {
  children: React.ReactNode;
}

const EducationalLayout: React.FC<EducationalLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="sticky top-0 z-50">
        <DynamicNav />
      </header>
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-pink-700 text-white p-4 text-center">
        <p>&copy; {new Date().getFullYear()} AI Powered Interactive Book. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default EducationalLayout;
