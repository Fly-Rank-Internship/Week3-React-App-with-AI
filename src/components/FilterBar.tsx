import type { Filter } from "../types";

type FilterBarProps = {
  filter: Filter;
  counts: Record<Filter, number>;
  onChange: (filter: Filter) => void;
};

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "done", label: "Done" },
];

export function FilterBar({ filter, counts, onChange }: FilterBarProps) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {FILTERS.map((option) => (
        <button
          key={option.value}
          type="button"
          className="filter-bar__button"
          aria-pressed={filter === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
          <span className="filter-bar__count">{counts[option.value]}</span>
        </button>
      ))}
    </div>
  );
}
