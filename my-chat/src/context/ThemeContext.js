import React, { createContext, useState, useEffect } from 'react';

// Create the theme context
export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Get the initial theme from local storage or default to a light theme
  const storedTheme = localStorage.getItem('appTheme');
  const [theme, setTheme] = useState(storedTheme || 'light');

  // Function to toggle or set the theme
  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('appTheme', newTheme);
  };

  // Apply the theme as a CSS variable to the root element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    // You might want to define actual CSS variables based on the theme
    if (theme === 'light') {
      document.documentElement.style.setProperty('--primary-color', '#f8f9fa'); // Light background
      document.documentElement.style.setProperty('--text-color', '#212529'); // Dark text
      document.documentElement.style.setProperty('--accent-color', '#007bff'); // Blue accent
    } else if (theme === 'dark') {
      document.documentElement.style.setProperty('--primary-color', '#343a40'); // Dark background
      document.documentElement.style.setProperty('--text-color', '#f8f9fa'); // Light text
      document.documentElement.style.setProperty('--accent-color', '#6610f2'); // Purple accent
    } else if (theme === 'custom') {
      const customColor = localStorage.getItem('customThemeColor') || '#28a745'; // Default green
      document.documentElement.style.setProperty('--primary-color', customColor);
      document.documentElement.style.setProperty('--text-color', '#fff'); // Adjust text color as needed
      document.documentElement.style.setProperty('--accent-color', '#ffc107'); // Yellow accent
      setCustomColor(customColor); // Update the custom color state
    }
  }, [theme]);

  // State for custom color picker
  const [customColor, setCustomColor] = useState(localStorage.getItem('customThemeColor') || '#28a745');

  const changeCustomColor = (color) => {
    setCustomColor(color);
    localStorage.setItem('customThemeColor', color);
    changeTheme('custom'); // Trigger theme update
  };

  return (
    <ThemeContext.Provider value={{ theme, changeTheme, customColor, changeCustomColor }}>
      {children}
    </ThemeContext.Provider>
  );
};