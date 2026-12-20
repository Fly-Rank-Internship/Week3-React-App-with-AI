export const DURATIONS = [15, 25, 45, 60] as const;

export type Duration = (typeof DURATIONS)[number];

export type Task = {
  id: string;
  title: string;
  duration: Duration;
  done: boolean;
  createdAt: number;
};

export type Filter = "all" | "open" | "done";
