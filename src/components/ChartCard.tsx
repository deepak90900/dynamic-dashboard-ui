import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { ChartData } from "../types/dashboard";

type Props = {
  data: ChartData;
};

export default function ChartCard({ data }: Props) {
  return (
    <div className="card">
      <h3>{data.title}</h3>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data.points}>
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#4f46e5" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
