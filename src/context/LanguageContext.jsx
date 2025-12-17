import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export const industries = [
  { id: 'all', name: 'All Industries', flag: '🎬' },
  { id: 'telugu', name: 'Telugu', flag: '🎭' },
  { id: 'hindi', name: 'Hindi', flag: '🎪' },
  { id: 'tamil', name: 'Tamil', flag: '🎨' },
  { id: 'kannada', name: 'Kannada', flag: '🎯' },
  { id: 'malayalam', name: 'Malayalam', flag: '🎸' }
];

export const LanguageProvider = ({ children }) => {
  const [selectedIndustry, setSelectedIndustry] = useState(() => {
    // Get from localStorage or default to 'all'
    return localStorage.getItem('selectedIndustry') || 'all';
  });

  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    // Persist selection to localStorage
    localStorage.setItem('selectedIndustry', selectedIndustry);
  }, [selectedIndustry]);

  const value = {
    selectedIndustry,
    setSelectedIndustry,
    selectedCategory,
    setSelectedCategory,
    industries
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

