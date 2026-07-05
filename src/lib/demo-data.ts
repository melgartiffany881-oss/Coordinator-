import { createServerFn } from "@tanstack/react-start";

// ─── Types ───────────────────────────────────────────────

export interface Wedding {
  id: string;
  coupleName: string;
  date: string;
  venue: string;
  status: "active" | "completed" | "cancelled";
  tasksTotal: number;
  tasksDone: number;
  vendorCount: number;
  budget: number;
  budgetSpent: number;
}

export interface Task {
  id: string;
  weddingId: string;
  weddingName: string;
  title: string;
  due: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

export interface DashboardStats {
  activeWeddings: number;
  todayTasks: number;
  pendingPayments: number;
  upcomingEvents: number;
}

// ─── Demo Data ───────────────────────────────────────────

const demoWeddings: Wedding[] = [
  {
    id: "w1",
    coupleName: "Emma & James",
    date: "2026-09-12",
    venue: "The Grand Ballroom, New York",
    status: "active",
    tasksTotal: 8,
    tasksDone: 5,
    vendorCount: 7,
    budget: 45000,
    budgetSpent: 28200,
  },
  {
    id: "w2",
    coupleName: "Sophia & Michael",
    date: "2026-10-24",
    venue: "Riverside Garden, Austin",
    status: "active",
    tasksTotal: 12,
    tasksDone: 3,
    vendorCount: 5,
    budget: 32000,
    budgetSpent: 12400,
  },
  {
    id: "w3",
    coupleName: "Olivia & Ethan",
    date: "2026-11-07",
    venue: "Sunset Cliffs, San Diego",
    status: "active",
    tasksTotal: 15,
    tasksDone: 2,
    vendorCount: 9,
    budget: 55000,
    budgetSpent: 8900,
  },
];

const demoTasks: Task[] = [
  { id: "t1", weddingId: "w1", weddingName: "Emma & James", title: "Confirm final headcount with venue", due: "Today", priority: "high", completed: false },
  { id: "t2", weddingId: "w2", weddingName: "Sophia & Michael", title: "Send timeline to photographer", due: "Today", priority: "high", completed: false },
  { id: "t3", weddingId: "w1", weddingName: "Emma & James", title: "Review floral mockup", due: "Tomorrow", priority: "medium", completed: false },
  { id: "t4", weddingId: "w3", weddingName: "Olivia & Ethan", title: "Schedule tasting with caterer", due: "Tomorrow", priority: "medium", completed: false },
  { id: "t5", weddingId: "w2", weddingName: "Sophia & Michael", title: "Confirm DJ playlist", due: "In 3 days", priority: "low", completed: false },
];

// ─── Server Functions ────────────────────────────────────

export const getDashboardStats = createServerFn({ method: "GET" }).handler(async () => {
  const stats: DashboardStats = {
    activeWeddings: 3,
    todayTasks: demoTasks.filter((t) => t.due === "Today" && !t.completed).length,
    pendingPayments: 12400,
    upcomingEvents: 5,
  };
  return stats;
});

export const getUpcomingWeddings = createServerFn({ method: "GET" }).handler(async () => {
  return demoWeddings;
});

export const getTodayTasks = createServerFn({ method: "GET" }).handler(async () => {
  return demoTasks;
});

export const getWedding = createServerFn({ method: "GET" }).handler(async () => {
  return demoWeddings[0];
});

export function getDaysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  const diff = target.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}