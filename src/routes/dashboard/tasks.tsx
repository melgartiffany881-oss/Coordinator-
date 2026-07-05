import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/tasks")({
  component: () => (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">Tasks</h1>
        <p className="mt-1 text-sm text-warm-gray">All tasks across your weddings.</p>
      </div>
      <div className="card flex items-center justify-center py-16">
        <p className="text-sm text-warm-gray">Task overview coming soon. View tasks per wedding from the wedding detail page.</p>
      </div>
    </div>
  ),
});