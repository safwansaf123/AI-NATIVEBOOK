# Data Model: AI Powered Interactive Book Application

## Entities

### Chapter

Represents a single content unit within the interactive book.

-   **id**: (String, Unique Identifier) Auto-generated UUID for the chapter.
-   **title**: (String) The title of the chapter.
-   **order**: (Integer) The sequential order of the chapter within the book.
-   **content_mdx**: (Text) The full content of the chapter in MDX (Markdown with JSX) format.
-   **status**: (Enum: "draft", "published", "archived") Current publication status of the chapter.
-   **created_at**: (Timestamp) Date and time when the chapter was created.
-   **updated_at**: (Timestamp) Date and time when the chapter was last updated.
-   **ai_summary_id**: (String, Optional, Foreign Key to AI Summary) Link to the AI-generated summary for this chapter.

**Relationships**:
-   One-to-one with `AI Summary` (optional).

### AI Summary

Represents an AI-generated concise summary for a specific chapter.

-   **id**: (String, Unique Identifier) Auto-generated UUID for the summary.
-   **chapter_id**: (String, Foreign Key to Chapter) Link to the chapter this summary belongs to.
-   **summary_text**: (Text) The AI-generated summary content.
-   **generated_at**: (Timestamp) Date and time when the summary was generated.
-   **version**: (Integer) Version of the AI summary, in case it's re-generated.

**Relationships**:
-   One-to-one with `Chapter`.

## Assumptions for Data Model

-   The interactive book will have a linear chapter structure, hence the `order` field.
-   Content will be primarily static (MDX files) managed through Docusaurus, implying file-based storage for `content_mdx` initially, but the model allows for database representation.
-   AI summaries are distinct entities to allow for re-generation, versioning, or absence.
