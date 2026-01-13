import type { DashboardResponse } from "../types/dashboard";
import { MetricCard, ChartCard, ListCard, ProgressCard } from "./index";
import { UI_TEXT } from "../constants/uiText";

type Props = {
  response: DashboardResponse | null;
  loading: boolean;
};

export default function DisplayPanel({ response, loading }: Props) {
  if (loading) {
    return (
      <div className="card loading-card">
        <div className="skeleton title" />
        <div className="skeleton line" />
        <div className="skeleton line short" />
      </div>
    );
  }
  if (!response) {
    return <p>{UI_TEXT.emptyState.noData}</p>;
  }

  switch (response.type) {
    case "metric":
      return <MetricCard data={response.data} />;
    case "chart":
      return <ChartCard data={response.data} />;
    case "list":
      return <ListCard data={response.data} />;
    case "progress":
      return <ProgressCard data={response.data} />;
    default:
      return null;
  }
}
