'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Theme = 'maroon' | 'white';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('white');

  useEffect(() => {
    // Apply theme as data attribute to the document element
    document.documentElement.setAttribute('data-theme', theme);

    // Update CSS variables based on theme
    if (theme === 'maroon') {
      document.documentElement.style.setProperty('--background-start-rgb', '128, 0, 0');
      document.documentElement.style.setProperty('--background-end-rgb', '100, 0, 0');
      document.documentElement.style.setProperty('--foreground-rgb', '255, 255, 255');
    } else {
      // white theme
      document.documentElement.style.setProperty('--background-start-rgb', '255, 255, 255');
      document.documentElement.style.setProperty('--background-end-rgb', '255, 255, 255');
      document.documentElement.style.setProperty('--foreground-rgb', '0, 0, 0');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};