export interface AISummary {
  id: string;
  chapter_id: string; // UUID of the chapter
  summary_text: string;
  generated_at: string; // ISO 8601 string for timestamp
  version: number;
}
