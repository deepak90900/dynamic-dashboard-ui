import type { ProgressData } from "../types/dashboard";

type Props = {
  data: ProgressData;
};

export default function ProgressCard({ data }: Props) {
  const percent = Math.round((data.current / data.target) * 100);

  return (
    <div className="card">
      <h3>{data.title}</h3>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>

      <p>
        {data.current} / {data.target} {data.unit}
      </p>
    </div>
  );
}
