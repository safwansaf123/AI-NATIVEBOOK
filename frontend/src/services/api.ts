import { Chapter, ChapterStatus } from '../types/Chapter';
import { AISummary } from '../types/AISummary';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api/v1';

export const apiClient = {
  async getChapters(status?: ChapterStatus): Promise<Chapter[]> {
    const url = new URL(`${API_BASE_URL}/chapters`);
    if (status) {
      url.searchParams.append('status', status);
    }
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Failed to fetch chapters: ${response.statusText}`);
    }
    return response.json();
  },

  async getChapterById(chapterId: string): Promise<Chapter> {
    const response = await fetch(`${API_BASE_URL}/chapters/${chapterId}`);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Chapter with ID ${chapterId} not found.`);
      }
      throw new Error(`Failed to fetch chapter ${chapterId}: ${response.statusText}`);
    }
    return response.json();
  },

  async getChapterSummary(chapterId: string): Promise<AISummary> {
    const response = await fetch(`${API_BASE_URL}/chapters/${chapterId}/summary`);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Summary for chapter ${chapterId} not found.`);
      }
      throw new Error(`Failed to fetch summary for chapter ${chapterId}: ${response.statusText}`);
    }
    return response.json();
  },

  async requestAISummaryGeneration(chapterId: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/chapters/${chapterId}/summary`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}), // Empty body as per API spec
    });
    if (!response.ok) {
      if (response.status === 409) {
        throw new Error(`Summary for chapter ${chapterId} already exists or is in progress.`);
      }
      throw new Error(`Failed to request summary generation for chapter ${chapterId}: ${response.statusText}`);
    }
  },
};