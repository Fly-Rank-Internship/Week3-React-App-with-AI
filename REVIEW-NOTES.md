# Review notes

These are the changes I made after reading the AI-generated code, not before. Each one starts with what the first version did.

## 1. `localStorage` reading could crash the app

**First version** (`src/storage.ts`): `const tasks = JSON.parse(localStorage.getItem("tasks")!)` with no try/catch and no shape check. A stale key from an earlier experiment, or a half-written value, threw on module load and left a blank page. It also trusted `duration`, so a stored `duration: 30` would have produced a task the select could not show.

**Problem**: bad stored data is normal, not exceptional. A planner must open with an empty list instead of a broken screen.

**Change**: `loadTasks` reads inside a `try`, returns `[]` for a missing key, broken JSON or a non-array value, and keeps only records that pass `isTask` (string `id`, non-blank `title`, duration from the shared `DURATIONS` list, boolean `done`, numeric `createdAt`). `saveTasks` swallows quota and private-mode errors so a failed write does not stop the UI. `storage.test.ts` covers broken JSON, a non-array and five bad records.

## 2. Totals were stored in state and updated by hand

**First version** (`src/App.tsx`): the assistant added `const [totalMinutes, setTotalMinutes] = useState(0)` and `const [doneMinutes, setDoneMinutes] = useState(0)`, then updated them in three places — add, toggle and remove. Marking a task done twice moved the numbers twice, and a reset left the totals on screen.

**Problem**: the same fact lived in two places, so they drifted.

**Change**: one `useMemo` over `tasks` returns `totalMinutes`, `doneMinutes`, `remainingMinutes`, `doneCount` and `openCount`. Nothing recalculates by hand, and an invalid state cannot exist. The filter counts reuse the same object.

## 3. The validation error was invisible to screen readers

**First version** (`src/components/TaskForm.tsx`): `<span className="error">{message}</span>` under the input, no `role`, no id, nothing pointing at it. The input kept `aria-invalid` off, and focus stayed on the submit button after a failed add.

**Problem**: the message was on screen but not announced, and a keyboard user had to tab back to find the field.

**Change**: the error is a `<p id="task-title-error" role="alert">`, the input switches `aria-describedby` between the hint and the error, `aria-invalid` follows the error state, and `titleInput.current?.focus()` runs before the early return. The hint also stays as the description when there is no error.

## 4. One empty state for two different situations

**First version** (`src/components/TaskList.tsx`): `if (tasks.length === 0) return <p>No tasks yet</p>`, where `tasks` was already the filtered list. With tasks marked done and the Open filter active, the app said "No tasks yet" while two tasks sat in All.

**Problem**: the message was wrong, and the person could not tell the difference between an empty plan and an empty filter.

**Change**: `TaskList` takes both the visible tasks and `totalCount`. No tasks at all gives "No tasks yet / Add your first task above"; no visible tasks gives a message that depends on the filter ("Nothing open" or "Nothing done yet"), with a line telling the person where the tasks went.

## 5. Minute totals were printed as raw numbers

**First version** (`src/components/Summary.tsx`): `{totalMinutes} min` and `{doneMinutes} min`. A plan of four 45 minute tasks showed "180 min planned / 0 min remaining".

**Problem**: slow to read, and nothing else in the app could format minutes, so the same expression was about to be copied into the task row.

**Change**: `formatMinutes` in `src/format.ts` returns "0 min", "59 min", "1 h", "1 h 30 min". The summary, the progress label and any future caller use it. `format.test.ts` pins the 60 minute boundary, which is where a naive `total / 60` version printed "1.5 h".

## 6. Progress could divide by zero

**First version** (`src/components/Summary.tsx`): `const percent = (doneMinutes / totalMinutes) * 100` and `style={{ width: `${percent}%` }}`. On an empty plan that is `NaN%`, the browser ignores it, and `aria-valuenow` was still set to `NaN`.

**Problem**: an invalid ARIA value and an unreadable bar on first load, which is the first thing a new visitor sees.

**Change**: `totalMinutes === 0 ? 0 : Math.round(...)`, and the bar is always 0 at the start. `App.test.tsx` checks that a fresh app reports `aria-valuenow="0"`.

## 7. The task row was not properly labelled

**First version** (`src/components/TaskItem.tsx`): the title sat in a `<span>` next to the checkbox, and the remove button said only "Remove".

**Problem**: a screen reader announced "checkbox, unchecked" with no name, and four "Remove" buttons with no way to tell which task each one deletes.

**Change**: the title is a `<label htmlFor="task-<id>">`, so the checkbox name is the task title. The remove button carries `aria-label={`Remove ${task.title}`}` while keeping the visible text short. The checkbox is `accent-color: var(--slate)` and the row keeps a full focus ring.

## 8. Reset used a native confirm

**First version** (`src/App.tsx`): `onClick={() => { if (confirm("Reset all tasks?")) setTasks([]); }}`. It looked nothing like the app, it could be blocked by the browser, and it was untestable in jsdom without stubbing `window`.

**Problem**: two problems in one. A native dialog leaves the design, and deleting the whole plan on one click is too easy.

**Change**: a `isConfirmingReset` flag swaps the button for an inline "Remove all N tasks?" question with "Yes, reset" and "Cancel". Focus stays in the page, the count in the question is real, and the test drives the confirm step without stubbing anything.

## Smaller fixes

- `src/App.tsx`: `createId` was `crypto.randomUUID()`. It failed in an older Safari I still support, so it is now a timestamp plus a random suffix.
- `src/index.css`: the assistant set `outline: none` on `:focus` and replaced it with a colour change. I removed that and used `:focus-visible` with a 2px terracotta outline at 2px offset, so the focus ring is visible on every control.
- `src/types.ts`: duration was `number`. It is now a union made from `DURATIONS`, so `storage.ts` and the select cannot drift apart, and a wrong duration is a type error rather than a runtime surprise.
