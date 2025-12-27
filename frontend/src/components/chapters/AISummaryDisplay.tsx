'use client';

import React, { useState } from 'react';
import { AISummary } from '../../types/AISummary';
import { apiClient } from '../../services/api';

interface AISummaryDisplayProps {
  chapterId: string;
  initialSummary?: AISummary;
}

const AISummaryDisplay: React.FC<AISummaryDisplayProps> = ({ chapterId, initialSummary }) => {
  const [summary, setSummary] = useState<AISummary | undefined>(initialSummary);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const fetchOrGenerateSummary = async () => {
    setLoading(true);
    setError(null);
    try {
      let fetchedSummary = summary;
      if (!fetchedSummary) {
        // First try to fetch it if it exists
        try {
          fetchedSummary = await apiClient.getChapterSummary(chapterId);
        } catch (e: any) {
          // If not found, request generation
          if (e.message.includes('not found')) {
            await apiClient.requestAISummaryGeneration(chapterId);
            // After requesting, try to fetch again (or poll, but for now, just a fetch)
            // In a real app, you might have a polling mechanism or server-sent events
            fetchedSummary = await apiClient.getChapterSummary(chapterId); 
          } else {
            throw e; // Re-throw other errors
          }
        }
      }
      setSummary(fetchedSummary);
      setShowSummary(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!showSummary) {
    return (
      <div className="mt-6 p-4 border border-pink-300 bg-pink-50 rounded-lg text-center">
        <button
          onClick={fetchOrGenerateSummary}
          disabled={loading}
          className="px-6 py-2 bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-full shadow-md transition duration-300"
        >
          {loading ? 'Generating Summary...' : 'View AI Summary'}
        </button>
        {error && <p className="text-red-600 mt-2">{error}</p>}
      </div>
    );
  }

  return (
    <div className="mt-6 p-4 border border-pink-300 bg-pink-50 rounded-lg shadow-inner">
      <h3 className="text-xl font-bold text-pink-700 mb-2">AI Summary</h3>
      {loading && <p className="text-pink-700">Loading summary...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {summary && (
        <>
          <p className="text-gray-800 leading-relaxed">{summary.summary_text}</p>
          <button
            onClick={() => setShowSummary(false)}
            className="mt-4 px-4 py-1 text-sm bg-pink-100 text-pink-700 rounded-full hover:bg-pink-200 transition-colors"
          >
            Hide Summary
          </button>
        </>
      )}
    </div>
  );
};

export default AISummaryDisplay;