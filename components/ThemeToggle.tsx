'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { Sun, Moon, Heart } from 'lucide-react';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    if (theme === 'white') {
      setTheme('maroon');
    } else {
      setTheme('white');
    }
  };

  const getThemeIcon = () => {
    if (theme === 'maroon') {
      return <Heart className="h-5 w-5 text-red-600 fill-current" />;
    } else {
      return <div className="h-5 w-5 rounded-full bg-gray-300 border border-gray-400" />;
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      aria-label={`Switch to ${theme === 'white' ? 'maroon' : 'white'} theme`}
    >
      {getThemeIcon()}
    </button>
  );
};

export default ThemeToggle;