# Quickstart Guide: AI Powered Interactive Book Application

This guide provides instructions to quickly set up and run the AI Powered Interactive Book application locally.

## 1. Prerequisites

Ensure you have the following installed on your system:

-   **Git**: For cloning the repository.
-   **Node.js** (v18.x or later): Required for Next.js (frontend) and Docusaurus (content management). We recommend using `nvm` (Node Version Manager) to manage Node.js versions.
-   **npm** (Node Package Manager) or **Yarn**: Comes with Node.js installation.
-   **Python** (v3.9 or later): Required for the AI summarization backend service. We recommend using `pyenv` or `conda` to manage Python environments.
-   **Poetry** (optional, but recommended): Python dependency manager used in the backend. Install with `pip install poetry`.

## 2. Clone the Repository

First, clone the project repository to your local machine:

```bash
git clone <repository-url>
cd aibooks # Or your project root directory name
```

## 3. Frontend Setup (Next.js)

Navigate to the `frontend` directory and install its dependencies:

```bash
cd frontend
npm install # or yarn install
cd ..
```

## 4. Backend Setup (Python AI Service)

Navigate to the `backend` directory, create a virtual environment, and install Python dependencies. Poetry is recommended for dependency management.

```bash
cd backend
poetry env use python3.9 # Or your preferred Python version
poetry install
cd ..
```

### Environment Variables

The backend AI service may require environment variables (e.g., API keys for external AI models). Create a `.env` file in the `backend` directory:

```dotenv
# Example:
# OPENAI_API_KEY=your_openai_api_key
```

Consult the `backend`'s README for specific environment variables needed.

## 5. Content Setup (Docusaurus)

The Docusaurus content is located in the `content` directory. The Docusaurus project was initialized in this directory. Its dependencies have been installed as part of the `create-docusaurus` process.

The content (Markdown/MDX files) is consumed and rendered by the Next.js frontend application directly. No separate `npm install` is typically needed in the `content/` directory if it was initialized correctly, as the frontend will handle its processing.
## 6. Run the Application

### Start Frontend (Next.js)

```bash
cd frontend
npm run dev # or yarn dev
```
This will start the Next.js development server, typically accessible at `http://localhost:3000`.

### Start Backend (Python AI Service)

In a separate terminal, start the Python AI service.

```bash
cd backend
# Assuming Poetry is installed and environment is set up
poetry run python src/ai_summarizer/main.py
```
The application should now be running with both frontend and AI services active. You can access the interactive book in your web browser.

## 7. Next Steps

-   Explore the example chapter content.
-   Test the dynamic navigation.
-   Verify AI summarization functionality.
-   Refer to `specs/001-ai-book-app/plan.md` for the overall implementation plan.
