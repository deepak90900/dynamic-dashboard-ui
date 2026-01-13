export type MetricData = {
  value: number;
  label: string;
  change: string;
  trend: "up" | "down";
};

export type ChartPoint = {
  label: string;
  value: number;
};

export type ChartData = {
  title: string;
  points: ChartPoint[];
};

export type ListItem = {
  id: number;
  text: string;
  status: "completed" | "pending";
  time: string;
};

export type ListData = {
  title: string;
  items: ListItem[];
};

export type ProgressData = {
  title: string;
  current: number;
  target: number;
  unit: string;
};

export type DashboardResponse =
  | { type: "metric"; data: MetricData }
  | { type: "chart"; data: ChartData }
  | { type: "list"; data: ListData }
  | { type: "progress"; data: ProgressData };
