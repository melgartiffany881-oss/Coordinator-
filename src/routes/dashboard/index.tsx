import { createFileRoute } from "@tanstack/react-router";
import { getDaysUntil, getUpcomingWeddings, getTodayTasks, getDashboardStats, formatDate } from "~/lib/demo-data";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardPage,
});

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function DashboardPage() {
  const weddings = getUpcomingWeddings.useServerFn();
  const tasks = getTodayTasks.useServerFn();
  const stats = getDashboardStats.useServerFn();

  const today = new Date();
  const dateStr = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
            {getGreeting()}, Sarah
          </h1>
          <p className="mt-1 text-sm text-warm-gray">{dateStr}</p>
        </div>
        <button className="btn-primary inline-flex items-center gap-2 w-fit">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          New Wedding
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Active Weddings", value: `${stats.activeWeddings}`, icon: "💒" },
          { label: "Today's Tasks", value: `${stats.todayTasks}`, icon: "📋" },
          { label: "Pending Vendor Payments", value: `$${(stats.pendingPayments / 1000).toFixed(1)}k`, icon: "💳" },
          { label: "Upcoming Events", value: `${stats.upcomingEvents}`, sub: "Next 7 days", icon: "📅" },
        ].map((stat, i) => (
          <div key={i} className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-warm-gray-light">{stat.label}</p>
                <p className="mt-1.5 text-2xl font-bold text-charcoal">{stat.value}</p>
                {stat.sub && <p className="mt-1 text-xs text-warm-gray">{stat.sub}</p>}
              </div>
              <span className="text-2xl">{stat.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Weddings */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl font-semibold text-charcoal">Upcoming Weddings</h2>
          <a
            href="/dashboard/weddings"
            className="text-sm font-medium text-sage-dark hover:text-sage transition-colors"
          >
            View all
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {weddings.map((wedding) => {
            const daysUntil = getDaysUntil(wedding.date);
            return (
              <a
                key={wedding.id}
                href={`/dashboard/weddings/${wedding.id}`}
                className="card group cursor-pointer block"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-charcoal group-hover:text-sage-dark transition-colors truncate">
                      {wedding.coupleName}
                    </h3>
                    <p className="mt-1 text-sm text-warm-gray truncate">{wedding.venue}</p>
                  </div>
                  <div className="ml-3 flex flex-col items-center flex-shrink-0">
                    <span className="font-serif text-2xl font-bold text-gold">{daysUntil}</span>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-warm-gray-light">
                      {daysUntil === 1 ? "day away" : "days away"}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <span className="inline-flex items-center rounded-full bg-sage/10 px-2.5 py-0.5 text-xs font-medium text-sage-dark">
                    {new Date(wedding.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <span className="text-xs text-warm-gray">
                    {wedding.tasksDone}/{wedding.tasksTotal} tasks
                  </span>
                  <span className="text-xs text-warm-gray">
                    {wedding.vendorCount} vendors
                  </span>
                </div>

                {/* Task progress bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-warm-gray-light mb-1">
                    <span>Progress</span>
                    <span>{Math.round((wedding.tasksDone / wedding.tasksTotal) * 100)}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-sage/10">
                    <div
                      className="h-1.5 rounded-full bg-sage transition-all"
                      style={{ width: `${(wedding.tasksDone / wedding.tasksTotal) * 100}%` }}
                    />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Today's Tasks & Revenue Widget */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Today's Tasks */}
        <section className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-semibold text-charcoal">Today's Tasks</h2>
            <a
              href="/dashboard/tasks"
              className="text-sm font-medium text-sage-dark hover:text-sage transition-colors"
            >
              View all
            </a>
          </div>

          {tasks.length === 0 ? (
            <div className="card flex items-center justify-center py-8">
              <p className="text-sm text-warm-gray">Nothing due today ✨</p>
            </div>
          ) : (
            <div className="space-y-2">
              {tasks.map((task) => {
                const priorityStyles = {
                  high: "border-l-rose bg-rose/5",
                  medium: "border-l-gold bg-gold/5",
                  low: "border-l-sage bg-sage/5",
                };
                return (
                  <div
                    key={task.id}
                    className={`flex items-start gap-3 rounded-lg border-l-2 bg-warm-white p-4 shadow-sm transition-all hover:shadow-md ${
                      priorityStyles[task.priority]
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5 h-4 w-4 rounded border-sage/30 text-sage focus:ring-sage/20"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-charcoal">{task.title}</p>
                      <p className="mt-0.5 text-xs text-warm-gray">
                        {task.weddingName} · {task.due}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                        task.priority === "high"
                          ? "bg-rose/10 text-rose"
                          : task.priority === "medium"
                            ? "bg-gold/10 text-gold-dark"
                            : "bg-sage/10 text-sage-dark"
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Revenue Widget */}
        <section>
          <h2 className="font-serif text-xl font-semibold text-charcoal mb-4">Revenue Overview</h2>
          <div className="card">
            <p className="text-xs font-medium uppercase tracking-wider text-warm-gray-light">Monthly Revenue</p>
            <p className="mt-1.5 font-serif text-3xl font-bold text-charcoal">$8,400</p>
            <p className="mt-1 text-xs text-sage">+12% vs last month</p>

            <div className="mt-6 space-y-3">
              <div>
                <div className="flex justify-between text-xs text-warm-gray mb-1">
                  <span>Budget Utilization</span>
                  <span>62%</span>
                </div>
                <div className="h-2 rounded-full bg-sage/10">
                  <div className="h-2 w-[62%] rounded-full bg-gold" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-warm-gray mb-1">
                  <span>Tasks Completed</span>
                  <span>42%</span>
                </div>
                <div className="h-2 rounded-full bg-sage/10">
                  <div className="h-2 w-[42%] rounded-full bg-sage" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}