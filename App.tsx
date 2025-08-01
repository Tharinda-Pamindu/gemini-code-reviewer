
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import CodeInput from './components/CodeInput';
import ReviewOutput from './components/ReviewOutput';
import { reviewCode } from './services/geminiService';
import { DEFAULT_CODE, SUPPORTED_LANGUAGES } from './constants';
import type { Language } from './types';

const App: React.FC = () => {
  const [code, setCode] = useState<string>(DEFAULT_CODE);
  const [language, setLanguage] = useState<Language>(SUPPORTED_LANGUAGES[0]);
  const [review, setReview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleReview = useCallback(async () => {
    if (!code.trim()) {
      setError("Cannot review empty code.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setReview(null);
    try {
      const feedback = await reviewCode(code, language.label);
      setReview(feedback);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to get review: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [code, language]);

  return (
    <div className="flex h-screen w-screen bg-[#1e1e1e] text-gray-300 font-sans antialiased">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex flex-col md:flex-row h-full overflow-hidden p-2 md:p-4 gap-4">
          <div className="flex-1 flex flex-col min-h-0">
            <CodeInput
              code={code}
              onCodeChange={setCode}
              onReview={handleReview}
              language={language}
              onLanguageChange={setLanguage}
              isLoading={isLoading}
            />
          </div>
          <div className="flex-1 flex flex-col min-h-0">
            <ReviewOutput review={review} isLoading={isLoading} error={error} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
