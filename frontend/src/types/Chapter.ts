export type ChapterStatus = "draft" | "published" | "archived";

export interface Chapter {
  id: string;
  title: string;
  order: number;
  content_mdx: string;
  status: ChapterStatus;
  created_at: string; // ISO 8601 string for timestamp
  updated_at: string; // ISO 8601 string for timestamp
  ai_summary_id?: string; // Optional UUID
}
