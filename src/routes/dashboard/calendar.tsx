import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { getUpcomingWeddings, getDaysUntil } from "~/lib/demo-data";

export const Route = createFileRoute("/dashboard/calendar")({
  component: CalendarPage,
});

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function CalendarPage() {
  const weddings = getUpcomingWeddings.useServerFn();
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  // Get wedding dates for this month
  const monthWeddings = weddings.filter((w) => {
    const d = new Date(w.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const weddingDays = new Set(monthWeddings.map((w) => new Date(w.date).getDate()));

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">Calendar</h1>
        <p className="mt-1 text-sm text-warm-gray">Your wedding schedule at a glance.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Calendar Grid */}
        <div className="lg:col-span-2">
          <div className="card">
            {/* Month navigation */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={prevMonth}
                className="rounded-lg p-2 text-warm-gray hover:bg-sage/10 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="font-serif text-xl font-semibold text-charcoal">
                {monthNames[currentMonth]} {currentYear}
              </h2>
              <button
                onClick={nextMonth}
                className="rounded-lg p-2 text-warm-gray hover:bg-sage/10 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
              {dayNames.map((name) => (
                <div key={name} className="py-2 text-center text-xs font-medium uppercase tracking-wider text-warm-gray-light">
                  {name}
                </div>
              ))}
            </div>

            {/* Calendar days */}
            <div className="grid grid-cols-7">
              {/* Empty cells for days before the 1st */}
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} className="min-h-[80px] p-2" />
              ))}

              {/* Day cells */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const hasWedding = weddingDays.has(day);
                const isToday =
                  day === new Date().getDate() &&
                  currentMonth === new Date().getMonth() &&
                  currentYear === new Date().getFullYear();

                return (
                  <div
                    key={day}
                    className={`min-h-[80px] border-t border-sage/10 p-2 transition-colors ${
                      isToday ? "bg-sage/5" : "hover:bg-sage/5"
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                        isToday
                          ? "bg-sage text-white"
                          : hasWedding
                            ? "bg-gold/20 text-gold-dark"
                            : "text-warm-gray"
                      }`}
                    >
                      {day}
                    </span>
                    {hasWedding && (
                      <div className="mt-1 space-y-0.5">
                        {monthWeddings
                          .filter((w) => new Date(w.date).getDate() === day)
                          .map((w) => (
                            <a
                              key={w.id}
                              href={`/dashboard/weddings/${w.id}`}
                              className="block truncate rounded px-1 py-0.5 text-[10px] font-medium text-sage-dark bg-sage/10 hover:bg-sage/20 transition-colors"
                            >
                              {w.coupleName}
                            </a>
                          ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Upcoming Events List */}
        <div>
          <h2 className="font-serif text-xl font-semibold text-charcoal mb-4">Upcoming Events</h2>
          <div className="space-y-3">
            {weddings.length === 0 ? (
              <div className="card flex items-center justify-center py-8">
                <p className="text-sm text-warm-gray">No upcoming weddings</p>
              </div>
            ) : (
              weddings.map((w) => {
                const days = getDaysUntil(w.date);
                const d = new Date(w.date);
                return (
                  <a
                    key={w.id}
                    href={`/dashboard/weddings/${w.id}`}
                    className="card flex items-center gap-4 group hover:border-sage/40"
                  >
                    <div className="flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-sage/10">
                      <span className="font-serif text-lg font-bold text-sage-dark">{d.getDate()}</span>
                      <span className="text-[10px] font-medium uppercase text-sage-dark">
                        {d.toLocaleDateString("en-US", { month: "short" })}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-charcoal group-hover:text-sage-dark transition-colors truncate">
                        {w.coupleName}
                      </p>
                      <p className="text-xs text-warm-gray truncate">{w.venue}</p>
                    </div>
                    <span className="text-xs font-medium text-gold whitespace-nowrap">
                      {days} {days === 1 ? "day" : "days"}
                    </span>
                  </a>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}