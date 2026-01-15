import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-white shadow-sm border-b border-green-100 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-green-600 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <path d="M12 22v-8" />
              <path d="M5 12c0 3.3 2.7 6 6 6s6-2.7 6-6" />
              <path d="M5 12V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5" />
              <path d="M9 22h6" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Genius Farmer</h1>
            <p className="text-xs text-green-600 font-medium">Genius Farmer Scanner</p>
          </div>
        </div>
      </div>
    </header>
  );
};