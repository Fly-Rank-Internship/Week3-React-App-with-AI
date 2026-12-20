import { formatMinutes } from "../format";

type SummaryProps = {
  totalMinutes: number;
  doneMinutes: number;
  remainingMinutes: number;
  doneCount: number;
  taskCount: number;
};

export function Summary({
  totalMinutes,
  doneMinutes,
  remainingMinutes,
  doneCount,
  taskCount,
}: SummaryProps) {
  const percent = totalMinutes === 0 ? 0 : Math.round((doneMinutes / totalMinutes) * 100);

  return (
    <section className="summary" aria-labelledby="summary-heading">
      <h2 className="summary__heading" id="summary-heading">
        This sprint
      </h2>

      <dl className="summary__stats">
        <div className="summary__stat">
          <dt>Planned</dt>
          <dd>{formatMinutes(totalMinutes)}</dd>
        </div>
        <div className="summary__stat">
          <dt>Done</dt>
          <dd>{formatMinutes(doneMinutes)}</dd>
        </div>
        <div className="summary__stat">
          <dt>Remaining</dt>
          <dd>{formatMinutes(remainingMinutes)}</dd>
        </div>
      </dl>

      <div className="progress">
        <div
          className="progress__track"
          role="progressbar"
          aria-label="Study progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-valuetext={`${percent}% of the planned work is done`}
        >
          <div className="progress__fill" style={{ width: `${percent}%` }} />
        </div>
        <p className="progress__label">
          {percent}% done · {doneCount} of {taskCount} tasks
        </p>
      </div>
    </section>
  );
}
