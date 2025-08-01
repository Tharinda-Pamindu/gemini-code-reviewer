
import React from 'react';

interface ReviewOutputProps {
  review: string | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center h-full">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);

const Placeholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
        <h3 className="text-lg font-semibold">AI Review Panel</h3>
        <p className="max-w-md">Your code review will appear here. Click "Review Code" to get feedback from Gemini.</p>
    </div>
);


const ReviewOutput: React.FC<ReviewOutputProps> = ({ review, isLoading, error }) => {
  const renderMarkdown = (text: string) => {
    // Escape HTML to prevent XSS before processing
    const escapeHtml = (unsafe: string) => {
        return unsafe
             .replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;")
             .replace(/"/g, "&quot;")
             .replace(/'/g, "&#039;");
    }

    // Process backticks first
    let processedText = text.replace(/```([\s\S]*?)```/g, (match, code) => `<pre class="bg-gray-900/50 p-3 my-2 rounded-md font-mono text-sm overflow-x-auto"><code>${escapeHtml(code.trim())}</code></pre>`);
    processedText = processedText.replace(/`([^`]+)`/g, '<code class="bg-gray-700 text-yellow-300 rounded px-1.5 py-0.5 font-mono text-sm">$1</code>');
    
    const lines = processedText.split('\n');
    const elements: string[] = [];
    
    lines.forEach(line => {
      if (line.startsWith('### ')) {
        elements.push(`<h3 class="text-lg font-semibold text-blue-400 mt-4 mb-2 border-b border-gray-700 pb-1">${line.substring(4)}</h3>`);
      } else if (line.startsWith('## ')) {
        elements.push(`<h2 class="text-xl font-bold text-blue-300 mt-5 mb-3">${line.substring(3)}</h2>`);
      } else if (line.startsWith('# ')) {
        elements.push(`<h1 class="text-2xl font-extrabold text-blue-200 mt-6 mb-4">${line.substring(2)}</h1>`);
      } else if (line.match(/^(\s*(\*|-)\s)/)) {
        const itemContent = line.replace(/^(\s*(\*|-)\s)/, '');
        elements.push(`<li class="my-1">${itemContent}</li>`);
      } else if (line.trim() === '') {
        // do nothing
      } else {
         // check if the line belongs to a list
        const lastElement = elements[elements.length -1] || '';
        if(lastElement.startsWith('<li>') || lastElement.startsWith('<ul')) {
             elements.push(`<p class="text-gray-300 ml-6">${line}</p>`);
        } else {
             elements.push(`<p class="text-gray-300">${line}</p>`);
        }
      }
    });

    // Wrap list items in <ul>
    let html = elements.join('\n');
    html = html.replace(/<\/li>\n<li>/g, '</li><li>');
    html = html.replace(/((<li>.*<\/li>\n*)+)/g, '<ul class="list-disc space-y-2 pl-6">\n$1</ul>\n');

    return { __html: html };
  };

  return (
    <div className="bg-[#252526] rounded-lg shadow-md flex flex-col h-full overflow-hidden">
      <div className="p-2 bg-[#333333] border-b border-gray-700">
        <h2 className="text-sm font-medium text-gray-300 px-2">AI Code Review</h2>
      </div>
      <div className="p-4 flex-1 overflow-y-auto prose prose-invert prose-sm max-w-none">
        {isLoading && <LoadingSpinner />}
        {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-md">{error}</div>}
        {!isLoading && !error && !review && <Placeholder />}
        {review && <div dangerouslySetInnerHTML={renderMarkdown(review)} />}
      </div>
    </div>
  );
};

export default ReviewOutput;
