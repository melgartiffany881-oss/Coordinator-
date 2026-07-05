import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/settings")({
  component: () => (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-warm-gray">Account and workspace settings.</p>
      </div>
      <div className="card flex items-center justify-center py-16">
        <p className="text-sm text-warm-gray">Settings page coming soon.</p>
      </div>
    </div>
  ),
});