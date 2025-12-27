import React from 'react';
import { Chapter as ChapterType } from '../../types/Chapter';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import AISummaryDisplay from './AISummaryDisplay'; // Import the new component

interface ChapterProps {
  chapter: ChapterType;
  mdxSource: MDXRemoteSerializeResult;
}

const Chapter: React.FC<ChapterProps> = ({ chapter, mdxSource }) => {
  if (!chapter || !mdxSource) {
    return (
      <div className="text-center py-10 text-gray-500">
        <p>No chapter data available.</p>
      </div>
    );
  }

  return (
    <article className="max-w-prose mx-auto p-4 md:p-8 bg-white shadow-lg rounded-lg my-8">
      <h2 className="text-4xl font-bold text-pink-700 mb-6 border-b-2 border-pink-300 pb-2">
        {chapter.title}
      </h2>
      <div className="prose prose-pink max-w-none">
        <MDXRemote {...mdxSource} />
      </div>
      {/* AI Summary will be integrated here */}
      {chapter.ai_summary_id && <AISummaryDisplay chapterId={chapter.id} />}
      {!chapter.ai_summary_id && (
        <AISummaryDisplay chapterId={chapter.id} /> // Allow generating even if no summary ID initially
      )}
    </article>
  );
};

export default Chapter;
