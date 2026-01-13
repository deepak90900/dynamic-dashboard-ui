import type { DashboardResponse } from "../types/dashboard";

export const responses: DashboardResponse[] = [
  // ===== METRIC (TREND UP) =====
  {
    type: "metric",
    data: {
      value: 1247,
      label: "Active Users",
      change: "+12.5%",
      trend: "up",
    },
  },

  // ===== METRIC (TREND DOWN) =====
  {
    type: "metric",
    data: {
      value: 982,
      label: "Active Users",
      change: "-8.2%",
      trend: "down",
    },
  },

  // ===== METRIC (DIFFERENT LABEL) =====
  {
    type: "metric",
    data: {
      value: 312,
      label: "Fraud Alerts",
      change: "+3.1%",
      trend: "up",
    },
  },

  // ===== CHART (SALES) =====
  {
    type: "chart",
    data: {
      title: "Weekly Sales",
      points: [
        { label: "Mon", value: 45 },
        { label: "Tue", value: 52 },
        { label: "Wed", value: 48 },
        { label: "Thu", value: 61 },
        { label: "Fri", value: 58 },
      ],
    },
  },

  // ===== CHART (FRAUD ALERTS) =====
  {
    type: "chart",
    data: {
      title: "Fraud Alerts (Weekly)",
      points: [
        { label: "Mon", value: 12 },
        { label: "Tue", value: 18 },
        { label: "Wed", value: 9 },
        { label: "Thu", value: 22 },
        { label: "Fri", value: 15 },
      ],
    },
  },

  // ===== LIST (ORDERS) =====
  {
    type: "list",
    data: {
      title: "Recent Orders",
      items: [
        {
          id: 1,
          text: "Order from John",
          status: "completed",
          time: "2 min ago",
        },
        {
          id: 2,
          text: "Order from Jane",
          status: "pending",
          time: "5 min ago",
        },
      ],
    },
  },

  // ===== LIST (CASE MANAGEMENT) =====
  {
    type: "list",
    data: {
      title: "Recent Cases",
      items: [
        {
          id: 1,
          text: "Transaction flagged",
          status: "pending",
          time: "1 min ago",
        },
        {
          id: 2,
          text: "Account review completed",
          status: "completed",
          time: "10 min ago",
        },
        {
          id: 3,
          text: "Dispute raised",
          status: "pending",
          time: "18 min ago",
        },
      ],
    },
  },

  // ===== PROGRESS (MONTHLY GOAL) =====
  {
    type: "progress",
    data: {
      title: "Monthly Goal",
      current: 7250,
      target: 10000,
      unit: "sales",
    },
  },

  // ===== PROGRESS (EDGE CASE - NEAR COMPLETION) =====
  {
    type: "progress",
    data: {
      title: "Cases Resolved",
      current: 950,
      target: 1000,
      unit: "cases",
    },
  },
];
