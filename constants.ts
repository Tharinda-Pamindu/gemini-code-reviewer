
import type { Language } from './types';

export const SUPPORTED_LANGUAGES: Language[] = [
  { value: 'typescript', label: 'TypeScript' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'go', label: 'Go' },
  { value: 'csharp', label: 'C#' },
  { value: 'rust', label: 'Rust' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
];

export const DEFAULT_CODE = `import React, { useState, useEffect, useCallback } from 'react';

// This component fetches data but has a common performance issue.
function BadDataFetcher() {
  const [data, setData] = useState(null);
  const [id, setId] = useState(1);

  // Problem: This function is redefined on every render.
  const fetchData = () => {
    console.log('Fetching data for id:', id);
    fetch(\`https://jsonplaceholder.typicode.com/todos/\${id}\`)
      .then(response => response.json())
      .then(json => setData(json));
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]); // Because fetchData is a new function each time, this causes an infinite loop.

  return (
    <div>
      <h1 style={{ color: "white" }}>Data Fetcher</h1>
      <button onClick={() => setId(id + 1)}>
        Fetch Next (ID: {id + 1})
      </button>
      {data ? <pre>{JSON.stringify(data, null, 2)}</pre> : <p>Loading...</p>}
    </div>
  );
}

export default BadDataFetcher;
`;
