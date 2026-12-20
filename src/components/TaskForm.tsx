import { useRef, useState, type FormEvent } from "react";
import { DURATIONS, type Duration } from "../types";

type TaskFormProps = {
  onAdd: (title: string, duration: Duration) => void;
};

const MIN_TITLE_LENGTH = 2;
const MAX_TITLE_LENGTH = 80;

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState<Duration>(25);
  const [error, setError] = useState<string | null>(null);
  const titleInput = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = title.trim();

    if (trimmed.length < MIN_TITLE_LENGTH) {
      setError("Give the task a title of at least 2 characters.");
      titleInput.current?.focus();
      return;
    }

    if (trimmed.length > MAX_TITLE_LENGTH) {
      setError("Keep the title to 80 characters or fewer.");
      titleInput.current?.focus();
      return;
    }

    onAdd(trimmed, duration);
    setTitle("");
    setError(null);
    titleInput.current?.focus();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="task-form__field">
        <label className="field-label" htmlFor="task-title">
          What will you study?
        </label>
        <input
          id="task-title"
          ref={titleInput}
          className="text-input"
          type="text"
          value={title}
          placeholder="Read chapter 3 of the statistics book"
          aria-invalid={error !== null}
          aria-describedby={error ? "task-title-error" : "task-title-hint"}
          onChange={(event) => {
            setTitle(event.target.value);
            setError(null);
          }}
        />
        <p className="field-hint" id="task-title-hint">
          Between 2 and 80 characters.
        </p>
        {error !== null && (
          <p className="field-error" id="task-title-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="task-form__field task-form__field--short">
        <label className="field-label" htmlFor="task-duration">
          Estimated duration
        </label>
        <select
          id="task-duration"
          className="select-input"
          value={duration}
          onChange={(event) => setDuration(Number(event.target.value) as Duration)}
        >
          {DURATIONS.map((minutes) => (
            <option key={minutes} value={minutes}>
              {minutes} min
            </option>
          ))}
        </select>
      </div>

      <button className="button button--primary" type="submit">
        Add task
      </button>
    </form>
  );
}
