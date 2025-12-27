import { render, screen } from '@testing-library/react';
import Chapter from '../src/components/chapters/Chapter';
import { Chapter as ChapterType } from '../src/types/Chapter';
import { serialize } from 'next-mdx-remote/serialize';

// Mock the MDXRemote component for testing purposes
jest.mock('next-mdx-remote', () => ({
  MDXRemote: ({ source }: { source: any }) => <div data-testid="mdx-remote">{source.compiledSource}</div>,
}));

describe('Chapter', () => {
  const mockChapter: ChapterType = {
    id: 'chapter-1',
    title: 'Test Chapter',
    order: 1,
    content_mdx: '## Hello World\nThis is **Markdown** content.',
    status: 'published',
    created_at: '2025-12-21T00:00:00Z',
    updated_at: '2025-12-21T00:00:00Z',
  };

  it('renders chapter title and content', async () => {
    const mdxSource = await serialize(mockChapter.content_mdx);
    render(<Chapter chapter={mockChapter} mdxSource={mdxSource} />);

    expect(screen.getByRole('heading', { name: /Test Chapter/i })).toBeInTheDocument();
    expect(screen.getByTestId('mdx-remote')).toHaveTextContent('## Hello World\nThis is **Markdown** content.');
  });

  it('renders a message when chapter data is not available', () => {
    render(<Chapter chapter={null as any} mdxSource={null as any} />);
    expect(screen.getByText(/No chapter data available/i)).toBeInTheDocument();
  });
});
