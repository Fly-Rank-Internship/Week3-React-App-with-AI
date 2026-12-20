# Prompts I used

These are the prompts I wrote while building Study Sprint, in order. I kept them short and gave the assistant the types and files it needed each time. Where a prompt was a correction, I say why.

## 1. Scaffold

> Set up a Vite + React + TypeScript app in this repo. Use plain CSS, no component library. Make the entry `src/main.tsx` and one top-level `App.tsx`. Add npm scripts for dev, build, test and lint, and add a `.gitignore` with node_modules, dist and .env files. Do not add a router, a state library or a backend.

Then I asked for the page shell:

> The page has a header with the app name and one line about what it does, then a section for adding a task, a summary section, and a tasks section. Keep it to one column, max width around 45rem, and calm spacing.

## 2. Data model

> Define a `Task` type with `id`, `title`, `duration`, `done` and `createdAt`. Duration is only 15, 25, 45 or 60 minutes, so make it a union type built from a constant list so the select and the storage check use the same source. Add a `Filter` union for all, open and done. Put this in `src/types.ts`.

## 3. Add-task form

> Build `src/components/TaskForm.tsx`. A text input labelled "What will you study?" and a duration select with the four options, plus an Add task button. Trim the title and reject anything shorter than 2 or longer than 80 characters. Show the error under the field with `role="alert"`, link it to the input with `aria-describedby`, set `aria-invalid`, and put focus back in the title input. Clear the error as soon as the person types again.

## 4. Persistence

> Add `src/storage.ts` with `loadTasks` and `saveTasks` using `localStorage` under the key `study-sprint.tasks`. `loadTasks` must never throw: if the stored string is not JSON, or not an array, or contains records that do not look like tasks, return an empty list or the valid tasks only. Also guard the write in case storage is full or blocked.

> In `App.tsx`, start state from `loadTasks` with a lazy initialiser and save in an effect when the task list changes.

## 5. Filters and summary

> Add All / Open / Done filter buttons with a count on each, as `aria-pressed` buttons in a group labelled "Filter tasks". Add a summary with planned, done and remaining minutes and a progress bar with `role="progressbar"` and `aria-valuenow`. Calculate the totals from the task list, do not keep them in a second piece of state.

> Format the minutes as "1 h 25 min" instead of just "85 min" once a total passes an hour. Put the formatter in `src/format.ts` so I can test it.

## 6. Accessibility and responsive polish

> Review the app for keyboard use and screen readers: every input needs a label, the checkbox must be tied to the task title, the Remove button needs an accessible name that includes the task title, and the progress bar needs an `aria-valuetext`. Add a clear `:focus-visible` ring using the terracotta accent.

> Check the layout at 375px wide. The form fields should stack, the Add button should go full width, and the task row should wrap without overlapping. At 1280px the app stays a single readable column.

> Add a reset button. I do not want a `window.confirm`; make it swap to a "Remove all N tasks?" question with Yes, reset and Cancel buttons in place.

## 7. Tests and final review

> Add Vitest and Testing Library tests for: adding a task and saving it, the short-title error, the long-title error, toggling done and the minutes updating, the filter counts and switching filters, removing a task, the reset confirm step, and starting empty when the stored data is broken. Also test `loadTasks` against broken JSON, a non-array value and invalid records, and test `formatMinutes` at the hour boundary.

> Now review the whole app as a reviewer would. Look for state that should be derived, missing keyboard support, unhandled storage errors and anything that can crash on bad input. List the problems with file names before you change anything.
