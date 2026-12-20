# Study Sprint

A small front-end app for planning one focused study block. You add the tasks you want to finish, give each one an estimated duration, then work through them and watch the remaining minutes go down.

Week 3 assignment for the FlyRank Front-end AI Engineering internship. No backend, no accounts: everything is saved in your browser.

## How to run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # type check and production build
npm test         # Vitest + Testing Library
npm run lint     # ESLint
```

## Features

- Add a task with a title and an estimated duration of 15, 25, 45 or 60 minutes.
- The title is trimmed and must be 2 to 80 characters. Bad input shows an inline error with `role="alert"`, and the title field is marked `aria-invalid` with `aria-describedby` pointing at the message.
- Each task has a checkbox to mark it done and a Remove button.
- Filter with All / Open / Done. Each filter shows its count, and the list header shows how many tasks are visible.
- Summary panel: planned, done and remaining minutes, task counts, and a progress bar driven by done minutes over planned minutes.
- Two empty states: one for an empty sprint, one for a filter that matches nothing.
- Tasks are saved in `localStorage` under `study-sprint.tasks`. Broken or foreign stored data is dropped instead of crashing the app.
- Reset sprint asks for a second click before it deletes anything.
- Responsive at 375px and 1280px, visible focus rings, a label for every input, usable with the keyboard alone.

Stored tasks survive a reload. A 60 minute task that you mark done moves 60 minutes from "Remaining" to "Done" and fills the bar by that share of the plan.

## Project structure

```
index.html
src/
  main.tsx              React entry
  App.tsx               state, totals, filter and reset flow
  App.css               app layout
  index.css             colour tokens, type, buttons and inputs
  types.ts              Task, Duration and Filter types
  storage.ts            guarded localStorage read and write
  format.ts             minute formatting ("1 h 25 min")
  components/
    TaskForm.tsx        add-task form and title validation
    FilterBar.tsx       All / Open / Done with counts
    TaskList.tsx        list, plus both empty states
    TaskItem.tsx        one task row
    Summary.tsx         minutes and progress bar
  *.test.ts(x)          Vitest + Testing Library tests
```

## Design

The colours and type come from my portfolio identity kit: paper `#FAF9F5`, ink `#16181D`, slate `#2F4B63`, terracotta `#B8532C`, Space Grotesk for headings and Inter for body text. The app is a small tool, so the layout stays quiet: one column, generous spacing, one accent colour used only for focus, progress and the destructive action.

## Checks run

- `npm install`: clean, 0 vulnerabilities.
- `npm test`: 3 test files, 15 tests passing.
- `npm run build`: `tsc --noEmit` clean, Vite build succeeded.
- `npm run lint`: ESLint clean.

I did not test this with other people, and I do not have usage numbers for it.

## How AI helped

I used an AI coding assistant during the build: to draft a first version of each piece, to explain errors I hit, and to suggest test cases. I reviewed every file it produced and rewrote parts of it. The prompts I used are in [PROMPTS.md](./PROMPTS.md), and the changes I made after review are in [REVIEW-NOTES.md](./REVIEW-NOTES.md).
