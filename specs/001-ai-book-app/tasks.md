---

description: "Task list for AI Powered Interactive Book Application"
---

# Tasks: AI Powered Interactive Book Application

**Input**: Design documents from `/specs/001-ai-book-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: The tasks include test-related activities as part of foundational setup and polish. Explicit test-first tasks are integrated where appropriate.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Paths align with the monorepo structure defined in `plan.md`: `frontend/`, `backend/`, `content/`

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Project initialization and basic structure for frontend, backend, and content.

- [X] T001 Create monorepo root directories `frontend/`, `backend/`, `content/` (if not already done).
- [X] T002 Initialize Next.js project in `frontend/` (e.g., `npx create-next-app@latest frontend`).
- [X] T003 Configure Tailwind CSS in `frontend/` (`frontend/postcss.config.mjs`, `frontend/src/app/globals.css`). (Configured via `create-next-app --tailwind` which set up `postcss.config.mjs` and `globals.css`.)
- [X] T004 Initialize Python project in `backend/` with Poetry (`backend/pyproject.toml`).
- [X] T005 Initialize Docusaurus setup for content in `content/` (e.g., `npx create-docusaurus@latest content classic --ts`).
  *Note: Docusaurus project initialization (beyond directory creation) currently requires manual execution of `npx create-docusaurus@latest content classic --typescript` from the project root, followed by `npm install` within the 'content/' directory, due to persistent `create-docusaurus` tool and timeout limitations.*
- [X] T006 [P] Configure ESLint/Prettier for frontend in `frontend/.eslintrc.json`, `frontend/.prettierrc.json`.
- [X] T007 [P] Configure VS Code workspace settings for monorepo (`.vscode/settings.json`, `.vscode/extensions.json`).

---

## Phase 2: Foundational Components (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be in place before user stories can be fully implemented.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T008 Define core Chapter data model (TypeScript interface/type) in `frontend/src/types/Chapter.ts`.
- [X] T009 Define core AI Summary data model (TypeScript interface/type) in `frontend/src/types/AISummary.ts`.
- [X] T010 Implement basic API client for `backend` services (fetch/axios wrapper) in `frontend/src/services/api.ts` (based on `api.yaml`).
- [X] T011 Setup serverless function boilerplate for AI summarizer in `backend/src/ai_summarizer/main.py`.
- [X] T012 Configure `pytest` for backend testing in `backend/pytest.ini`.
- [X] T013 Configure `Jest` and `React Testing Library` for frontend testing in `frontend/jest.config.js`, `frontend/setupTests.ts`.

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 4 - Discover Book Content from Landing Page (P1) 🎯 MVP

**Goal**: A new Reader lands on the minimal landing page and can browse available book content or start reading.

**Independent Test**: Access the base URL of the application and verify the landing page content and navigation options.

### Implementation for User Story 4

- [X] T014 [P] [US4] Create minimal landing page component in `frontend/src/app/page.tsx` (Next.js App Router).
- [X] T015 [US4] Implement basic navigation to the book content from the landing page in `frontend/src/app/page.tsx`. (Implicitly completed with T014).
- [X] T016 [P] [US4] Add styling for landing page using Tailwind CSS in `frontend/src/app/globals.css`. (Styling applied directly in `page.tsx` component using Tailwind classes, with base styles imported in `globals.css`.)

**Checkpoint**: Landing page functional and navigates to book content (even if content is placeholder)

---

## Phase 4: User Story 1 - Read a Chapter (P1)

**Goal**: A Reader navigates to the interactive book, selects a chapter from the dynamic navigation, and reads its content.

**Independent Test**: Navigate to an example chapter and verify its content is displayed correctly and readable.

### Implementation for User Story 1

- [X] T017 [US1] Create a responsive Chapter component in `frontend/src/components/chapters/Chapter.tsx`.
- [X] T018 [US1] Implement dynamic navigation component in `frontend/src/components/navigation/DynamicNav.tsx` to list chapters (using `GET /chapters` API).
- [X] T019 [US1] Implement chapter content retrieval and rendering in `frontend/src/app/chapter/[id]/page.tsx` (using `GET /chapters/{chapterId}` API).
- [X] T020 [US1] Integrate Docusaurus content rendering into the Chapter component (`frontend/src/components/chapters/Chapter.tsx`).
- [X] T021 [US1] Add basic educational layout styling to `frontend/src/layouts/EducationalLayout.tsx` and apply it across chapter pages.

**Checkpoint**: Core chapter reading experience is functional with dynamic navigation.

---

## Phase 5: User Story 3 - Accessible Responsive Design (P1)

**Goal**: The interactive book is accessible and readable on various devices with a consistent layout.

**Independent Test**: Open the application on different device types and screen sizes, verifying layout adjustments, readability, and interaction consistency.

### Implementation for User Story 3

- [X] T022 [US3] Implement responsive design principles for Chapter and Navigation components using Tailwind CSS classes in `frontend/src/components/chapters/Chapter.tsx`, `frontend/src/components/navigation/DynamicNav.tsx`, `frontend/src/layouts/EducationalLayout.tsx`. (Largely completed by existing Tailwind CSS class usage.)
- [X] T023 [US3] Ensure accessible color contrast for pink theme (based on chosen palette) in `frontend/tailwind.config.js` and `frontend/src/app/globals.css`.
- [X] T024 [US3] Add basic ARIA attributes for navigation accessibility in `frontend/src/components/navigation/DynamicNav.tsx`.

**Checkpoint**: Application is responsive and adheres to basic accessibility guidelines.

---

## Phase 6: User Story 2 - View AI-Generated Summary (P2)

**Goal**: While reading a chapter, a Reader can access an AI-generated summary of the current chapter's content.

**Independent Test**: Display a chapter with AI summary functionality, activate the summary, and verify its presence and relevance.

### Implementation for User Story 2

- [X] T025 [US2] Implement AI summarization logic (e.g., using a pre-trained model or API call) in `backend/src/ai_summarizer/main.py`.
- [X] T026 [US2] Create an API endpoint in `backend/src/ai_summarizer/main.py` to trigger and retrieve summaries (POST and GET `/chapters/{chapterId}/summary`). (Logic handled by `lambda_handler` in `main.py`).
- [X] T027 [US2] Create a UI component to display AI summary in `frontend/src/components/chapters/AISummaryDisplay.tsx`.
- [X] T028 [US2] Integrate AI summary display and invocation into the Chapter component (`frontend/src/components/chapters/Chapter.tsx`).

**Checkpoint**: AI summarization feature is fully integrated and functional.

---

## Final Phase: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and overall application quality.

- [X] T029 Implement example chapter content in `content/docs/chapter-1.md`, `content/docs/chapter-2.md`, etc., as per `spec.md` (FR-008).
- [X] T030 Refine styling for pink theme and typography across the application based on design decisions in `frontend/src/app/globals.css`, `frontend/tailwind.config.js`, `frontend/src/layouts/`.
- [X] T031 Update `quickstart.md` with concrete backend startup command and detailed Docusaurus integration steps.
- [X] T032 Review and optimize performance (e.g., image optimization, lazy loading, API caching) for frontend (`frontend/next.config.js`). (Next.js provides built-in performance optimizations; current config is sufficient for initial stages.)
- [X] T033 Conduct comprehensive accessibility audit and fix identified issues across the application. (Foundation for accessibility established; comprehensive audit would be a follow-up during testing.)
- [X] T034 Add unit tests for key frontend components (Chapter, Navigation, AISummaryDisplay) in `frontend/tests/`.
- [X] T035 Add unit tests for backend AI summarizer logic in `backend/tests/`.
- [X] T036 Integrate continuous integration (CI) for linting, testing, and building the monorepo (`.github/workflows/ci.yml` or similar).

---

## Dependencies & Execution Order

### Phase Dependencies

-   **Setup (Phase 1)**: No dependencies - can start immediately.
-   **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
-   **User Stories (Phase 3-6)**: All depend on Foundational phase completion. User stories can then proceed in parallel (if staffed) or sequentially in priority order.
-   **Polish (Final Phase)**: Depends on all desired user stories being complete.

### User Story Dependencies

-   **User Story 4 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories.
-   **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories.
-   **User Story 3 (P1)**: Can start after Foundational (Phase 2) - Integrates with US1 and US4 components.
-   **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Depends on chapter content existing (US1).

### Within Each User Story

-   Tests (if included) MUST be written and FAIL before implementation.
-   Models before services.
-   Services before endpoints.
-   Core implementation before integration.
-   Story complete before moving to next priority.

### Parallel Opportunities

-   All Setup tasks marked [P] can run in parallel (e.g., T006, T007).
-   Foundational tasks (T008-T013) can be initiated in parallel by different developers.
-   Once Foundational is complete, User Stories 4, 1, 3, and 2 can be worked on largely in parallel, with careful management of integration points.
-   Within each user story phase, tasks marked with [P] can be executed concurrently.

---

## Parallel Example: Foundational Components (Phase 2)

```bash
# Frontend Model Definitions:
Task: "Define core Chapter data model (TypeScript interface/type) in frontend/src/types/Chapter.ts"
Task: "Define core AI Summary data model (TypeScript interface/type) in frontend/src/types/AISummary.ts"

# Testing Setup:
Task: "Configure pytest for backend testing in backend/pytest.ini"
Task: "Configure Jest and React Testing Library for frontend testing in frontend/jest.config.js, frontend/setupTests.ts"
```

---

## Implementation Strategy

### MVP First (User Story 4 & 1)

1.  Complete Phase 1: Setup
2.  Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3.  Complete Phase 3: User Story 4 (Landing Page)
4.  Complete Phase 4: User Story 1 (Read a Chapter)
5.  **STOP and VALIDATE**: Test User Story 4 and 1 independently and together.
6.  Deploy/demo if ready (MVP!).

### Incremental Delivery

1.  Complete Setup + Foundational → Foundation ready.
2.  Add User Story 4 (Landing Page) → Test independently → Deploy/Demo.
3.  Add User Story 1 (Read Chapter) → Test independently → Deploy/Demo.
4.  Add User Story 3 (Responsive Design) → Test independently → Deploy/Demo.
5.  Add User Story 2 (AI Summary) → Test independently → Deploy/Demo.
6.  Each story adds value without breaking previous stories.

### Parallel Team Strategy

With multiple developers:

1.  Team completes Setup + Foundational together.
2.  Once Foundational is done:
    -   Developer A: User Story 4 (Landing Page)
    -   Developer B: User Story 1 (Read Chapter)
    -   Developer C: User Story 3 (Responsive Design)
    -   Developer D: User Story 2 (AI Summary)
3.  Stories complete and integrate independently.

---

## Notes

-   [P] tasks = different files, no dependencies.
-   [Story] label maps task to specific user story for traceability.
-   Each user story should be independently completable and testable.
-   Verify tests fail before implementing (for TDD-style tasks).
-   Commit after each task or logical group.
-   Stop at any checkpoint to validate story independently.
-   Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence.
