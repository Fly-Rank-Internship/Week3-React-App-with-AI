import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";
import { STORAGE_KEY } from "./storage";
import type { Task } from "./types";

const openTask: Task = {
  id: "open-1",
  title: "Read chapter 3",
  duration: 45,
  done: false,
  createdAt: 1_700_000_000_000,
};

const doneTask: Task = {
  id: "done-1",
  title: "Write summary",
  duration: 25,
  done: true,
  createdAt: 1_700_000_100_000,
};

function seed(tasks: Task[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function storedTasks(): Task[] {
  return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]") as Task[];
}

beforeEach(() => {
  window.localStorage.clear();
});

describe("Study Sprint", () => {
  it("adds a task and saves it", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/what will you study/i), "Read chapter 3");
    await user.selectOptions(screen.getByLabelText(/estimated duration/i), "45");
    await user.click(screen.getByRole("button", { name: /add task/i }));

    expect(screen.getByText("Read chapter 3")).toBeInTheDocument();
    expect(screen.getByText("45 min · Open")).toBeInTheDocument();
    expect(storedTasks()).toHaveLength(1);
    expect(storedTasks()[0]).toMatchObject({ title: "Read chapter 3", duration: 45, done: false });
  });

  it("shows an error for a title that is too short", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /add task/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/at least 2 characters/i);

    await user.type(screen.getByLabelText(/what will you study/i), " A ");
    await user.click(screen.getByRole("button", { name: /add task/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await user.type(screen.getByLabelText(/what will you study/i), "Read chapter 3");
    await user.click(screen.getByRole("button", { name: /add task/i }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows an error for a title that is too long", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/what will you study/i), "a".repeat(81));
    await user.click(screen.getByRole("button", { name: /add task/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/80 characters or fewer/i);
    expect(storedTasks()).toHaveLength(0);
  });

  it("marks a task as done and updates the minutes", async () => {
    const user = userEvent.setup();
    seed([openTask]);
    render(<App />);

    await user.click(screen.getByRole("checkbox", { name: "Read chapter 3" }));

    expect(screen.getByText("45 min · Done")).toBeInTheDocument();
    expect(storedTasks()[0].done).toBe(true);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("0 min")).toBeInTheDocument();
  });

  it("filters tasks and keeps the counts correct", async () => {
    const user = userEvent.setup();
    seed([openTask, doneTask]);
    render(<App />);

    const list = screen.getByRole("list");

    await user.click(screen.getByRole("button", { name: /^Open/ }));
    expect(within(list).getByText("Read chapter 3")).toBeInTheDocument();
    expect(within(list).queryByText("Write summary")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^Done/ }));
    expect(within(list).getByText("Write summary")).toBeInTheDocument();
    expect(within(list).queryByText("Read chapter 3")).not.toBeInTheDocument();
    expect(screen.getByText(/Showing 1 of 2/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^All/ }));
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
  });

  it("removes a task", async () => {
    const user = userEvent.setup();
    seed([openTask, doneTask]);
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Remove Read chapter 3" }));

    expect(screen.queryByText("Read chapter 3")).not.toBeInTheDocument();
    expect(storedTasks()).toHaveLength(1);
  });

  it("asks once more before it resets the sprint", async () => {
    const user = userEvent.setup();
    seed([openTask, doneTask]);
    render(<App />);

    await user.click(screen.getByRole("button", { name: /reset sprint/i }));
    expect(screen.getByText(/remove all 2 tasks/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /yes, reset/i }));

    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
    expect(storedTasks()).toHaveLength(0);
  });

  it("starts empty when stored data is broken", () => {
    window.localStorage.setItem(STORAGE_KEY, "{{{");
    render(<App />);

    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });
});
