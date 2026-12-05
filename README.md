# Abhyas — study app

A study app for Class 7. It starts with Maths (Cambridge Lower Secondary Mathematics, Learner's Book 8) and has room for more subjects later.
It works offline, installs like an app, and keeps all progress on the device.

## Opening it on the laptop

Double-click **`Start Abhyas.bat`**. The app opens in your browser at http://localhost:4173.
Keep the black window open while using the app. Close it when finished.

## What's inside (version 0.1)

- **Content:** Unit 9 (Sequences and functions), Unit 10 (Percentages), Project 3 (Quadrilateral tiling) and an Assertion & Reasoning skills lesson.
- **Every topic:** a lesson with step-by-step examples, practice that adapts to her level, hints first and then the worked solution, and freshly generated questions.
- **Mistake notebook:** each question comes back until she gets it right twice in a row.
- **Mock tests, revision cards and 60-second speed drills.**
- **My progress page:** strong and weak topics, and time studied each day.
- **My questions:** add questions from homework, with no coding.
- **Rough-work pad:** for the stylus. Once a pen is detected, palm touches are ignored.
- **What is this asking?:** built-in help on every question (no AI, works offline): what you are given, what you must find, how to start, what the answer should look like, key words explained, and a similar example solved step by step. Explanations live in `src/content/explain.ts`; every question recipe must have one (a test checks this). A "Still stuck? Ask Gemini" button copies the question and opens the Gemini website (Google allows under-18s there only with a parent-supervised account).
- **Read the lesson:** opens the lesson for that topic without leaving the question.
- **Settings:** light/dark theme, sounds, animations, break reminder, and backup/restore to move progress between devices.

## For developers (Claude)

- `npm run dev` runs the development server. `npm test` checks every question and generator. `npm run build` makes the production build in `dist/`.
- Content lives in `src/content/maths8/`. To add a unit, create `unitN.ts` with `lessons`, `questions`, `generators` and `cards`, then register it in `src/content/index.ts`.
- Progress is stored in `localStorage` under the key `abhyas:v1`.
