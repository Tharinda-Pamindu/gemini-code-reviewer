
import React from 'react';
import type { Language } from '../types';
import { SUPPORTED_LANGUAGES } from '../constants';

interface LanguageSelectorProps {
  selectedLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguage, onLanguageChange }) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = SUPPORTED_LANGUAGES.find(l => l.value === event.target.value);
    if (lang) {
      onLanguageChange(lang);
    }
  };

  return (
    <select
      value={selectedLanguage.value}
      onChange={handleChange}
      className="bg-[#3c3c3c] text-white border border-transparent rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      aria-label="Select programming language"
    >
      {SUPPORTED_LANGUAGES.map((lang) => (
        <option key={lang.value} value={lang.value}>
          {lang.label}
        </option>
      ))}
    </select>
  );
};

export default LanguageSelector;
