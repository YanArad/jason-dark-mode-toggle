import React from 'react';
import DarkModeToggle from './DarkModeToggle';
import { useTheme } from '../context/ThemeContext';

function Header() {
  const { theme } = useTheme();

  return (
    <header
      className={`flex items-center justify-between px-6 py-4 border-b transition-all duration-300 ease-in-out ${
        theme === 'dark'
          ? 'bg-gray-800 border-gray-700'
          : 'bg-gray-50 border-gray-200'
      }`}
    >
      <h2 className="text-xl font-semibold">My App</h2>
      <div className="flex items-center gap-4">
        {/* Placeholder for user profile icon */}
        <div
          className={`w-8 h-8 rounded-full ${
            theme === 'dark' ? 'bg-gray-600' : 'bg-gray-300'
          }`}
          aria-hidden="true"
        />
        <DarkModeToggle />
      </div>
    </header>
  );
}

export default Header;
