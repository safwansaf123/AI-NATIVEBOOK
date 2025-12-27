'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiClient } from '../../services/api';
import { Chapter } from '../../types/Chapter';

const DynamicNav: React.FC = () => {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchChapters = async () => {
      try {
        const fetchedChapters = await apiClient.getChapters('published'); // Fetch only published chapters
        // Sort chapters by their 'order' property
        fetchedChapters.sort((a, b) => a.order - b.order);
        setChapters(fetchedChapters);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchChapters();
  }, []);

  if (loading) {
    return (
      <nav aria-label="Main Navigation" className="p-4 bg-pink-100 shadow-md">
        <div className="container mx-auto">
          <p className="text-pink-700">Loading navigation...</p>
        </div>
      </nav>
    );
  }

  if (error) {
    return (
      <nav aria-label="Main Navigation" className="p-4 bg-red-100 shadow-md">
        <div className="container mx-auto">
          <p className="text-red-700">Error: {error}</p>
        </div>
      </nav>
    );
  }

  return (
    <nav aria-label="Main Navigation" className="p-4 bg-pink-100 shadow-md">
      <div role="menubar" className="container mx-auto flex flex-wrap gap-4 justify-center">
        {chapters.length === 0 ? (
          <p className="text-pink-700" role="alert">No chapters available.</p>
        ) : (
          chapters.map((chapter) => (
            <Link
              key={chapter.id}
              href={`/chapter/${chapter.id}`}
              className="px-4 py-2 rounded-md text-pink-700 hover:bg-pink-200 transition-colors duration-200"
              role="menuitem"
            >
              {chapter.title}
            </Link>
          ))
        )}
      </div>
    </nav>
  );
};

export default DynamicNav;
