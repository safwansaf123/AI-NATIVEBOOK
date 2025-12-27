---
id: chapter-2
title: Setting Up Your Interactive Book
slug: /chapter-2
---

## Project Structure Overview

The interactive book project is organized as a monorepo, containing three main parts:

*   **`frontend/`**: The Next.js application, responsible for the user interface, routing, and fetching content.
*   **`backend/`**: A Python-based serverless function that handles AI-related tasks, such as generating summaries.
*   **`content/`**: The Docusaurus project, which manages the book's content written in Markdown/MDX.

### Frontend Technologies

The frontend leverages modern web development tools:

*   **Next.js**: A React framework for building fast web applications.
*   **React**: For building interactive user interfaces.
*   **Tailwind CSS**: A utility-first CSS framework for rapid styling.
*   **MDX**: Allows writing React components inside Markdown content.

### Backend Technologies

The backend focuses on Python for AI capabilities:

*   **Python**: The primary language for AI summarization logic.
*   **Serverless Functions**: For scalable and cost-effective deployment of AI services.

### Content Management

**Docusaurus** is used to manage the book's content. It provides:

*   **Markdown/MDX Support**: Write rich content with embedded React components.
*   **Static Site Generation**: Efficiently serves pre-built content.
*   **Plugin System**: Extensible for various content needs.

This chapter provides a high-level overview of the project's technical foundation.
