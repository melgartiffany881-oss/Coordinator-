import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { getDaysUntil, formatDate } from "~/lib/demo-data";

export const Route = createFileRoute("/dashboard/weddings/")({
  component: WeddingDetailPage,
});

// Demo data for the wedding detail
const weddingData = {
  w1: {
    coupleName: "Emma & James",
    date: "2026-09-12",
    venue: "The Grand Ballroom, New York",
    venueAddress: "123 Park Avenue, New York, NY 10022",
    ceremonyTime: "4:00 PM",
    receptionTime: "6:30 PM",
    guestCount: 120,
    status: "active" as const,
    planner: "Sarah Planner",
    notes: "Emma wants a classic white and sage color palette. James is particular about the playlist. They met at a coffee shop in Brooklyn.",
    tasksTotal: 8,
    tasksDone: 5,
    budget: 45000,
    budgetSpent: 28200,
    vendorCount: 7,
  },
  w2: {
    coupleName: "Sophia & Michael",
    date: "2026-10-24",
    venue: "Riverside Garden, Austin",
    venueAddress: "456 River Road, Austin, TX 78701",
    ceremonyTime: "5:00 PM",
    receptionTime: "7:00 PM",
    guestCount: 95,
    status: "active" as const,
    planner: "Sarah Planner",
    notes: "Outdoor garden wedding. Backup plan in case of rain is the indoor pavilion. Michael's family is flying in from Chicago.",
    tasksTotal: 12,
    tasksDone: 3,
    budget: 32000,
    budgetSpent: 12400,
    vendorCount: 5,
  },
  w3: {
    coupleName: "Olivia & Ethan",
    date: "2026-11-07",
    venue: "Sunset Cliffs, San Diego",
    venueAddress: "789 Ocean View Drive, San Diego, CA 92109",
    ceremonyTime: "3:30 PM",
    receptionTime: "6:00 PM",
    guestCount: 150,
    status: "active" as const,
    planner: "Sarah Planner",
    notes: "Sunset ceremony on the cliffs. Ethan is a chef so he's very particular about the catering menu. Olivia wants live greenery throughout.",
    tasksTotal: 15,
    tasksDone: 2,
    budget: 55000,
    budgetSpent: 8900,
    vendorCount: 9,
  },
};

const demoVendors = [
  { id: "v1", name: "Elegant Blooms Floristry", category: "Florist", contact: "Maria@elegantblooms.com", phone: "(212) 555-0101", status: "confirmed" as const, cost: 3200 },
  { id: "v2", name: "Golden Hour Photography", category: "Photographer", contact: "jake@goldenhourphoto.com", phone: "(212) 555-0102", status: "confirmed" as const, cost: 4500 },
  { id: "v3", name: "Divine Catering Co.", category: "Caterer", contact: "orders@divinecatering.com", phone: "(212) 555-0103", status: "pending" as const, cost: 8500 },
  { id: "v4", name: "Melody Makers Band", category: "Music", contact: "bookings@melodymakers.com", phone: "(212) 555-0104", status: "confirmed" as const, cost: 3800 },
  { id: "v5", name: "The Perfect Dress Boutique", category: "Attire", contact: "chelsea@perfectdress.com", phone: "(212) 555-0105", status: "pending" as const, cost: 2200 },
];

const demoTimeline = [
  { id: "tl1", time: "10:00 AM", title: "Hair & Makeup Arrives", description: "Bridal suite preparation begins", category: "prep" },
  { id: "tl2", time: "12:00 PM", title: "Florist Delivery", description: "Bouquets, boutonnieres, and ceremony arrangements arrive", category: "setup" },
  { id: "tl3", time: "1:00 PM", title: "Caterer Setup", description: "Catering team arrives for reception setup", category: "setup" },
  { id: "tl4", time: "2:30 PM", title: "Photographer Arrives", description: "Getting-ready photos begin", category: "photos" },
  { id: "tl5", time: "3:30 PM", title: "First Look", description: "Private moment between the couple", category: "photos" },
  { id: "tl6", time: "4:00 PM", title: "Ceremony", description: "Main ceremony in the grand ballroom", category: "ceremony" },
  { id: "tl7", time: "5:00 PM", title: "Cocktail Hour", description: "Appetizers and drinks served in the garden", category: "reception" },
  { id: "tl8", time: "6:30 PM", title: "Reception Begins", description: "Grand entrance, dinner, and toasts", category: "reception" },
  { id: "tl9", time: "8:00 PM", title: "First Dance", description: "Couple's first dance followed by open dancing", category: "reception" },
  { id: "tl10", time: "10:00 PM", title: "Sparkler Send-off", description: "Grand exit with sparklers", category: "reception" },
];

const demoGuests = [
  { id: "g1", name: "Alice Johnson", side: "Bride", rsvp: "accepted" as const, meal: "Chicken" as const, allergies: "None", table: 1 },
  { id: "g2", name: "Bob Johnson", side: "Bride", rsvp: "accepted" as const, meal: "Fish" as const, allergies: "None", table: 1 },
  { id: "g3", name: "Carol Williams", side: "Bride", rsvp: "accepted" as const, meal: "Vegetarian" as const, allergies: "Dairy", table: 2 },
  { id: "g4", name: "David Smith", side: "Groom", rsvp: "pending" as const, meal: "Chicken" as const, allergies: "None", table: 3 },
  { id: "g5", name: "Emily Davis", side: "Groom", rsvp: "declined" as const, meal: "Fish" as const, allergies: "Shellfish", table: 0 },
  { id: "g6", name: "Frank Miller", side: "Groom", rsvp: "accepted" as const, meal: "Beef" as const, allergies: "None", table: 3 },
  { id: "g7", name: "Grace Lee", side: "Bride", rsvp: "accepted" as const, meal: "Vegetarian" as const, allergies: "Gluten", table: 2 },
  { id: "g8", name: "Vendor Meal", side: "Vendor", rsvp: "accepted" as const, meal: "Chicken" as const, allergies: "None", table: 0 },
];

const budgetItems = [
  { id: "b1", category: "Venue", estimated: 12000, actual: 12000, paid: true },
  { id: "b2", category: "Catering", estimated: 8500, actual: 0, paid: false },
  { id: "b3", category: "Photography", estimated: 4500, actual: 4500, paid: true },
  { id: "b4", category: "Florals", estimated: 3200, actual: 1600, paid: true },
  { id: "b5", category: "Music", estimated: 3800, actual: 1900, paid: true },
  { id: "b6", category: "Attire", estimated: 2200, actual: 0, paid: false },
  { id: "b7", category: "Decor", estimated: 3000, actual: 1500, paid: true },
  { id: "b8", category: "Transportation", estimated: 1800, actual: 0, paid: false },
  { id: "b9", category: "Stationery", estimated: 1200, actual: 1200, paid: true },
  { id: "b10", category: "Miscellaneous", estimated: 4800, actual: 0, paid: false },
];

const demoDocuments = [
  { id: "d1", name: "Venue Contract.pdf", type: "Contract", uploaded: "2026-01-15", size: "2.4 MB" },
  { id: "d2", name: "Catering Menu.pdf", type: "Menu", uploaded: "2026-02-03", size: "1.1 MB" },
  { id: "d3", name: "Floor Plan.pdf", type: "Layout", uploaded: "2026-02-20", size: "856 KB" },
  { id: "d4", name: "Music Playlist.xlsx", type: "Playlist", uploaded: "2026-03-01", size: "45 KB" },
];

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "timeline", label: "Timeline" },
  { id: "vendors", label: "Vendors" },
  { id: "tasks", label: "Tasks" },
  { id: "guests", label: "Guests" },
  { id: "budget", label: "Budget" },
  { id: "documents", label: "Documents" },
  { id: "notes", label: "Notes" },
] as const;

type TabId = (typeof tabs)[number]["id"];

function WeddingDetailPage() {
  const { id } = Route.useParams();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [noteText, setNoteText] = useState("");

  const wedding = weddingData[id as keyof typeof weddingData] || weddingData.w1;
  const daysUntil = getDaysUntil(wedding.date);

  return (
    <div className="space-y-6">
      {/* Wedding Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <a href="/dashboard/weddings" className="text-sm text-warm-gray hover:text-charcoal transition-colors">
              Weddings
            </a>
            <svg className="h-3 w-3 text-warm-gray-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-sm font-medium text-charcoal">{wedding.coupleName}</span>
          </div>
          <h1 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl mt-2">
            {wedding.coupleName}
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/10 px-3 py-1 text-xs font-medium text-sage-dark">
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(wedding.date)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/10 px-3 py-1 text-xs font-medium text-gold-dark">
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {daysUntil} {daysUntil === 1 ? "day" : "days"} away
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/10 px-3 py-1 text-xs font-medium text-sage-dark">
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {wedding.venue}
            </span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-sage/20">
        <nav className="flex gap-0 -mb-px overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "border-sage text-sage-dark"
                  : "border-transparent text-warm-gray hover:text-charcoal hover:border-warm-gray-light"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="card">
                <p className="text-xs font-medium uppercase tracking-wider text-warm-gray-light">Ceremony Time</p>
                <p className="mt-1.5 font-serif text-xl font-semibold text-charcoal">{wedding.ceremonyTime}</p>
              </div>
              <div className="card">
                <p className="text-xs font-medium uppercase tracking-wider text-warm-gray-light">Reception Time</p>
                <p className="mt-1.5 font-serif text-xl font-semibold text-charcoal">{wedding.receptionTime}</p>
              </div>
              <div className="card">
                <p className="text-xs font-medium uppercase tracking-wider text-warm-gray-light">Guest Count</p>
                <p className="mt-1.5 font-serif text-xl font-semibold text-charcoal">{wedding.guestCount}</p>
              </div>
              <div className="card">
                <p className="text-xs font-medium uppercase tracking-wider text-warm-gray-light">Vendors</p>
                <p className="mt-1.5 font-serif text-xl font-semibold text-charcoal">{wedding.vendorCount}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="card">
                <h3 className="font-serif text-lg font-semibold text-charcoal mb-3">Venue Details</h3>
                <p className="text-sm text-warm-gray">{wedding.venue}</p>
                <p className="text-sm text-warm-gray mt-1">{wedding.venueAddress}</p>
                <div className="mt-4 flex gap-2">
                  <button className="btn-outline text-xs">Get Directions</button>
                  <button className="btn-outline text-xs">Contact Venue</button>
                </div>
              </div>

              <div className="card">
                <h3 className="font-serif text-lg font-semibold text-charcoal mb-3">Progress</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm text-warm-gray mb-1">
                      <span>Tasks</span>
                      <span>{wedding.tasksDone}/{wedding.tasksTotal} completed</span>
                    </div>
                    <div className="h-2 rounded-full bg-sage/10">
                      <div className="h-2 rounded-full bg-sage" style={{ width: `${(wedding.tasksDone / wedding.tasksTotal) * 100}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm text-warm-gray mb-1">
                      <span>Budget</span>
                      <span>${(wedding.budgetSpent / 1000).toFixed(1)}k / ${(wedding.budget / 1000).toFixed(1)}k</span>
                    </div>
                    <div className="h-2 rounded-full bg-sage/10">
                      <div className="h-2 rounded-full bg-gold" style={{ width: `${(wedding.budgetSpent / wedding.budget) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === "timeline" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-warm-gray">Drag to reorder or click to edit. {demoTimeline.length} events scheduled.</p>
              <button className="btn-primary text-sm">+ Add Event</button>
            </div>
            <div className="space-y-2">
              {demoTimeline.map((event, i) => (
                <div key={event.id} className="card flex items-center gap-4 group hover:border-sage/40">
                  <div className="flex flex-col items-center">
                    <span className="font-serif text-lg font-bold text-sage-dark">{event.time}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-charcoal">{event.title}</p>
                    <p className="text-xs text-warm-gray">{event.description}</p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-sage/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-sage-dark">
                    {event.category}
                  </span>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity rounded-lg p-1.5 text-warm-gray-light hover:bg-sage/10">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Vendors Tab */}
        {activeTab === "vendors" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-warm-gray">{demoVendors.length} vendors booked</p>
              <button className="btn-primary text-sm">+ Add Vendor</button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {demoVendors.map((vendor) => (
                <div key={vendor.id} className="card group">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif text-base font-semibold text-charcoal">{vendor.name}</h3>
                      <p className="text-xs text-warm-gray mt-0.5">{vendor.category}</p>
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                        vendor.status === "confirmed" ? "bg-sage/10 text-sage-dark" : "bg-gold/10 text-gold-dark"
                      }`}
                    >
                      {vendor.status}
                    </span>
                  </div>
                  <div className="mt-3 space-y-1">
                    <p className="text-xs text-warm-gray">{vendor.contact}</p>
                    <p className="text-xs text-warm-gray">{vendor.phone}</p>
                    <p className="text-xs text-sage-dark font-medium">${vendor.cost.toLocaleString()}</p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="btn-outline text-xs flex-1">Call</button>
                    <button className="btn-outline text-xs flex-1">Email</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === "tasks" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-warm-gray">Check off tasks as you complete them</p>
              <button className="btn-primary text-sm">+ Add Task</button>
            </div>
            <div className="space-y-2">
              {[
                { title: "Book photographer", days: "12 months out", done: true },
                { title: "Secure venue", days: "12 months out", done: true },
                { title: "Choose caterer", days: "6 months out", done: true },
                { title: "Order invitations", days: "6 months out", done: true },
                { title: "Select wedding party", days: "6 months out", done: true },
                { title: "Book florist", days: "3 months out", done: false },
                { title: "Schedule tasting", days: "3 months out", done: false },
                { title: "Send invitations", days: "3 months out", done: true },
                { title: "Track RSVPs", days: "1 month out", done: false },
                { title: "Finalize seating chart", days: "1 month out", done: false },
                { title: "Confirm vendor arrivals", days: "Week of", done: false },
                { title: "Rehearsal dinner", days: "Rehearsal", done: false },
                { title: "Wedding day!", days: "Wedding Day", done: false },
              ].map((task, i) => (
                <div key={i} className="flex items-start gap-3 rounded-lg border border-sage/20 bg-warm-white p-4 shadow-sm transition-all hover:shadow-md">
                  <input
                    type="checkbox"
                    defaultChecked={task.done}
                    className="mt-0.5 h-4 w-4 rounded border-sage/30 text-sage focus:ring-sage/20"
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${task.done ? "text-warm-gray-light line-through" : "text-charcoal font-medium"}`}>
                      {task.title}
                    </p>
                    <p className="mt-0.5 text-xs text-warm-gray">{task.days}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Guests Tab */}
        {activeTab === "guests" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-warm-gray">
                {demoGuests.filter((g) => g.rsvp === "accepted").length} accepted · {demoGuests.filter((g) => g.rsvp === "pending").length} pending · {demoGuests.filter((g) => g.rsvp === "declined").length} declined
              </p>
              <button className="btn-primary text-sm">+ Add Guest</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-sage/20">
                    <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-wider text-warm-gray-light">Name</th>
                    <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-wider text-warm-gray-light">Side</th>
                    <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-wider text-warm-gray-light">RSVP</th>
                    <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-wider text-warm-gray-light">Meal</th>
                    <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-wider text-warm-gray-light">Allergies</th>
                    <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-wider text-warm-gray-light">Table</th>
                  </tr>
                </thead>
                <tbody>
                  {demoGuests.map((guest) => (
                    <tr key={guest.id} className="border-b border-sage/10 hover:bg-sage/5 transition-colors">
                      <td className="py-3 px-4 font-medium text-charcoal">{guest.name}</td>
                      <td className="py-3 px-4 text-warm-gray">{guest.side}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                            guest.rsvp === "accepted"
                              ? "bg-sage/10 text-sage-dark"
                              : guest.rsvp === "pending"
                                ? "bg-gold/10 text-gold-dark"
                                : "bg-rose/10 text-rose"
                          }`}
                        >
                          {guest.rsvp}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-warm-gray">{guest.meal}</td>
                      <td className="py-3 px-4 text-warm-gray">{guest.allergies}</td>
                      <td className="py-3 px-4 text-warm-gray">{guest.table || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Budget Tab */}
        {activeTab === "budget" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-warm-gray">
                Total: ${(budgetItems.reduce((s, i) => s + i.estimated, 0) / 1000).toFixed(0)}k estimated · ${(budgetItems.reduce((s, i) => s + i.actual, 0) / 1000).toFixed(1)}k spent
              </p>
              <button className="btn-primary text-sm">+ Add Item</button>
            </div>
            <div className="space-y-2">
              {budgetItems.map((item) => (
                <div key={item.id} className="card flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-charcoal">{item.category}</p>
                    <div className="mt-2">
                      <div className="flex justify-between text-xs text-warm-gray mb-1">
                        <span>${item.actual.toLocaleString()} / ${item.estimated.toLocaleString()}</span>
                        <span>{item.estimated > 0 ? Math.round((item.actual / item.estimated) * 100) : 0}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-sage/10">
                        <div
                          className={`h-1.5 rounded-full transition-all ${item.paid ? "bg-sage" : "bg-gold"}`}
                          style={{ width: `${item.estimated > 0 ? (item.actual / item.estimated) * 100 : 0}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                      item.paid ? "bg-sage/10 text-sage-dark" : "bg-gold/10 text-gold-dark"
                    }`}
                  >
                    {item.paid ? "Paid" : "Due"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === "documents" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-warm-gray">{demoDocuments.length} documents uploaded</p>
              <button className="btn-primary text-sm">Upload</button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {demoDocuments.map((doc) => (
                <div key={doc.id} className="card flex items-center gap-4 group hover:border-sage/40">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage/10">
                    <svg className="h-5 w-5 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-charcoal truncate group-hover:text-sage-dark transition-colors">{doc.name}</p>
                    <p className="text-xs text-warm-gray">{doc.type} · {doc.size}</p>
                  </div>
                  <button className="rounded-lg p-1.5 text-warm-gray-light hover:bg-sage/10 transition-colors">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes Tab */}
        {activeTab === "notes" && (
          <div className="space-y-4">
            <div className="card">
              <label className="block text-sm font-medium text-charcoal mb-2">Wedding Notes</label>
              <textarea
                value={noteText || wedding.notes}
                onChange={(e) => setNoteText(e.target.value)}
                className="w-full rounded-lg border border-sage/20 bg-warm-white p-3 text-sm text-charcoal placeholder:text-warm-gray-light focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20 min-h-[150px]"
                placeholder="Add notes about this wedding..."
              />
              <div className="mt-3 flex justify-end">
                <button className="btn-primary text-sm">Save Notes</button>
              </div>
            </div>
            <div className="card">
              <h3 className="font-serif text-base font-semibold text-charcoal mb-2">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: "Updated timeline", user: "Sarah", time: "2 hours ago" },
                  { action: "Added vendor: Divine Catering Co.", user: "Sarah", time: "1 day ago" },
                  { action: "Marked 3 tasks complete", user: "Sarah", time: "2 days ago" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <div className="h-2 w-2 mt-1.5 rounded-full bg-sage" />
                    <div>
                      <p className="text-charcoal">{activity.action}</p>
                      <p className="text-xs text-warm-gray">{activity.user} · {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}