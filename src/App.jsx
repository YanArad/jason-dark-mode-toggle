import React from 'react';
import Header from './components/Header';
import { useTheme } from './context/ThemeContext';

function App() {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-all duration-300 ease-in-out ${
        theme === 'dark'
          ? 'bg-gray-900 text-gray-100'
          : 'bg-white text-gray-900'
      }`}
    >
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">Dark Mode Toggle Demo</h1>
        <p className="text-lg leading-relaxed">
          This application demonstrates a fully accessible dark mode toggle
          built with React and TailwindCSS. Toggle the switch in the header to
          switch between light and dark themes. Your preference is saved to
          localStorage and persists across page reloads.
        </p>
      </main>
    </div>
  );
}

export default App;
