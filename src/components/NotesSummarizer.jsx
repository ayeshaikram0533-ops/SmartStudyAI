
import React, { useState } from 'react';

export default function NotesSummarizer() {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [source, setSource] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSummarize = async () => {
    if (!text.trim()) {
      setSummary('Please enter your notes first.');
      return;
    }

    setIsLoading(true);
    setSummary('');
    setSource('');

    try {
      const response = await fetch(
        'http://localhost:5000/api/summarize',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Summarization failed.');
      }

      setSummary(data.summary);
      setSource(data.source || 'Gemini AI');

    } catch (error) {
      console.error('Summarization error:', error);
      setSummary(error.message || 'Something went wrong.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="feature-layout">
      <div className="input-section">
        <textarea
          placeholder="Paste your notes here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          className="primary-btn"
          onClick={handleSummarize}
          disabled={isLoading}
        >
          {isLoading ? 'Summarizing...' : 'Summarize'}
        </button>
      </div>

      <div className="output-section">
        <h3>Summary</h3>

        {source && <span className="badge badge-cloud">{source}</span>}

        <p style={{ whiteSpace: 'pre-wrap' }}>
          {summary || 'Your summary will appear here...'}
        </p>
      </div>
    </div>
  );
}
