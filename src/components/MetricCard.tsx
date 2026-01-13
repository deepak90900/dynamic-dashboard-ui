import type { MetricData } from "../types/dashboard";

type Props = {
  data: MetricData;
};

export default function MetricCard({ data }: Props) {
  return (
    <div className="card">
      <h1>{data.value}</h1>
      <p>{data.label}</p>
      <span className={data.trend === "up" ? "up" : "down"}>
        {data.trend === "up" ? "▲" : "▼"} {data.change}
      </span>
    </div>
  );
}
