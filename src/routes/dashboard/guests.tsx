import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/guests")({
  component: () => (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">Guests</h1>
        <p className="mt-1 text-sm text-warm-gray">RSVP tracking and guest management across all weddings.</p>
      </div>
      <div className="card flex items-center justify-center py-16">
        <p className="text-sm text-warm-gray">Guest overview coming soon. Manage guests per wedding from the wedding detail page.</p>
      </div>
    </div>
  ),
});