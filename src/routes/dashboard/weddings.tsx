import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/weddings")({
  component: () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">All Weddings</h1>
          <p className="mt-1 text-sm text-warm-gray">Manage all your wedding projects.</p>
        </div>
        <button className="btn-primary">New Wedding</button>
      </div>
      <div className="card flex items-center justify-center py-16">
        <p className="text-sm text-warm-gray">Wedding list coming soon. Click a wedding card from the dashboard to view details.</p>
      </div>
    </div>
  ),
});