import React, { useState, useEffect } from 'react';
import IDE from './components/IDE';
import './App.css';

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('cipherstudio-theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('cipherstudio-theme', newTheme);
  };

  return (
    <div className={`app ${theme}`}>
      <IDE theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}

export default App;

