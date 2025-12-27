import { notFound } from 'next/navigation';
import { apiClient } from '../../../../src/services/api';
import Chapter from '../../../../src/components/chapters/Chapter';
import { MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import EducationalLayout from '../../../../src/layouts/EducationalLayout'; // Import the layout

interface ChapterPageProps {
  params: {
    id: string;
  };
}

export const revalidate = 0; // Set revalidate to 0 to ensure content is always fresh

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { id } = params;
  let chapter;

  try {
    chapter = await apiClient.getChapterById(id);
  } catch (error) {
    console.error(`Error fetching chapter ${id}:`, error);
    notFound();
  }

  if (!chapter) {
    notFound();
  }

  // Serialize the MDX content for rendering
  let mdxSource: MDXRemoteSerializeResult;
  try {
    mdxSource = await serialize(chapter.content_mdx);
  } catch (error) {
    console.error(`Error serializing MDX content for chapter ${id}:`, error);
    notFound(); // Or handle this gracefully
  }

  return (
    <EducationalLayout> {/* Apply the layout */}
      <div className="container mx-auto p-4">
        <Chapter chapter={chapter} mdxSource={mdxSource} />
      </div>
    </EducationalLayout>
  );
}
