
import React from 'react';
import type { Language } from '../types';
import LanguageSelector from './LanguageSelector';

interface CodeInputProps {
  code: string;
  onCodeChange: (code: string) => void;
  onReview: () => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
  isLoading: boolean;
}

const CodeInput: React.FC<CodeInputProps> = ({
  code,
  onCodeChange,
  onReview,
  language,
  onLanguageChange,
  isLoading,
}) => {
  return (
    <div className="bg-[#252526] rounded-lg shadow-md flex flex-col h-full overflow-hidden">
      <div className="flex justify-between items-center p-2 bg-[#333333] border-b border-gray-700">
        <span className="text-sm font-medium text-gray-300 px-2">{`code.${language.value}`}</span>
        <div className="flex items-center gap-4">
          <LanguageSelector selectedLanguage={language} onLanguageChange={onLanguageChange} />
          <button
            onClick={onReview}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-semibold py-1 px-4 rounded text-sm transition-colors"
          >
            {isLoading ? 'Reviewing...' : 'Review Code'}
          </button>
        </div>
      </div>
      <div className="flex-1 relative">
          <textarea
            value={code}
            onChange={(e) => onCodeChange(e.target.value)}
            className="w-full h-full p-4 bg-transparent text-gray-300 font-mono text-sm resize-none focus:outline-none absolute inset-0"
            placeholder="Paste your code here..."
            spellCheck="false"
          />
      </div>
    </div>
  );
};

export default CodeInput;
