# oddball-code-challenge-repo-1787851627155-oakley-senior-full-stack-engineer

# Coding Challenge: Windows Desktop Notes App for VA Website Developers

## Problem Description
Jacob, this coding challenge is for a **Senior Full Stack Engineer** position and is designed at a **senior level** while still being scoped to be completable in **90 minutes**.

Build a **Windows desktop note-taking application** to help **Veterans Affairs (VA) website developers** organize their development efforts. The app should support capturing notes related to tasks, bugs, accessibility concerns, content updates, and technical follow-ups. The intended workflow is lightweight, fast, and practical for engineers collaborating on government-facing web experiences.

This challenge is tailored primarily to the role requirements, with some consideration for your background. The goal is to evaluate your ability to structure a maintainable full stack desktop application, model useful developer-facing workflows, and implement a polished solution with clear tradeoff decisions.

You are provided with a clean starter project using **Electron + TypeScript**. Your task is to complete and extend it.

## Requirements
Implement the following features:

1. **Create Notes**
   - Users can create a note with:
     - title
     - category
     - body
   - Suggested categories:
     - Bug
     - Feature
     - Accessibility
     - Content
     - DevOps
     - Research

2. **List Notes**
   - Display all saved notes in the desktop app.
   - Show key metadata:
     - title
     - category
     - last updated timestamp

3. **Filter Notes**
   - Allow filtering by category.
   - Include an "All" option.

4. **Search Notes**
   - Support text search across title and body.

5. **Persistence**
   - Notes must persist locally between app restarts.
   - You may use a JSON file, local lightweight storage approach, or another simple local persistence mechanism appropriate for the timebox.

6. **Edit Existing Notes**
   - Users should be able to select an existing note, update it, and save changes.

7. **Delete Notes**
   - Users should be able to remove a note.

8. **VA Developer Usefulness**
   - Include at least one thoughtful workflow enhancement for VA website developers, such as:
     - priority tagging
     - status indicator
     - issue type labeling
     - accessibility follow-up flag
     - simple export of notes for team sharing

## Technical Specifications
- Use the provided starter files.
- The app should run as a **Windows desktop application** using Electron.
- Use **TypeScript**.
- Keep the implementation pragmatic and production-minded.
- You may add files as needed.
- You may add lightweight dependencies if they help you move faster, but keep setup reasonable.
- The starter project currently includes:
  - `package.json`
  - `tsconfig.json`
  - `src/main.ts`
  - `src/preload.ts`
  - `src/index.html`

### Expected Architecture
A strong solution will typically include:
- a clear data model for notes
- separation between UI logic and persistence logic
- safe Electron IPC usage through preload APIs
- simple but maintainable state management
- sensible handling of note identifiers and timestamps

### Suggested Data Shape
You may use or extend a note structure like:
- `id: string`
- `title: string`
- `category: string`
- `body: string`
- `updatedAt: string`
- optional fields for your VA-focused enhancement

### Timebox
Please scope your work so it can reasonably be completed in **90 minutes**. Prioritize correctness, clarity, and maintainability over excessive feature breadth.

## Evaluation Criteria
Your submission will be evaluated on:

1. **Functionality**
   - Core note creation, editing, deletion, listing, filtering, search, and persistence work correctly.

2. **Code Quality**
   - Clean structure
   - Readable naming
   - Reasonable modularity
   - Maintainable TypeScript usage

3. **Desktop App Engineering**
   - Appropriate Electron usage
   - Safe renderer/main process communication
   - Good local persistence approach

4. **Product Thinking**
   - The app feels useful for VA website developers.
   - Your enhancement reflects practical engineering workflow awareness.

5. **Senior-Level Judgment**
   - Sensible tradeoffs within the timebox
   - Clear prioritization
   - Production-minded implementation choices

## Submission Instructions
Please submit:
1. Your completed source code
2. A short `README` addition or notes section describing:
   - what you completed
   - any tradeoffs or assumptions
   - what you would improve with more time
3. Instructions to run the app locally

### Run Expectations
Your final solution should be runnable with standard Node/Electron commands, for example:
- `npm install`
- `npm start`

### Notes
- Do not include starter file contents in your submission documentation; just work from the provided files.
- Feel free to add new source files and folders if helpful.
- Keep the experience polished but appropriately scoped for the timebox.