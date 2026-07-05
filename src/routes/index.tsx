import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { readFile } from "node:fs/promises";
import { useState } from "react";

const getBusinessName = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const cfg = JSON.parse(await readFile("site.json", "utf8")) as {
      businessName?: string;
    };
    return cfg.businessName?.trim() ?? "";
  } catch {
    return "";
  }
});

export const Route = createFileRoute("/")({
  loader: () => getBusinessName(),
  component: Home,
});

function Home() {
  const businessName = Route.useLoaderData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-ivory">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-sage/20 bg-ivory/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2">
            <span className="text-2xl">💒</span>
            <span className="font-serif text-xl font-semibold text-charcoal">
              {businessName}
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-warm-gray transition-colors hover:text-charcoal">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-warm-gray transition-colors hover:text-charcoal">
              How It Works
            </a>
            <a href="#pricing" className="text-sm font-medium text-warm-gray transition-colors hover:text-charcoal">
              Pricing
            </a>
            <a href="/dashboard" className="btn-primary text-sm">
              Start Free Trial
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center justify-center rounded-lg p-2 text-charcoal md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="border-t border-sage/20 bg-ivory px-6 pb-6 pt-4 md:hidden">
            <div className="flex flex-col gap-4">
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-warm-gray transition-colors hover:text-charcoal"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-warm-gray transition-colors hover:text-charcoal"
              >
                How It Works
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-warm-gray transition-colors hover:text-charcoal"
              >
                Pricing
              </a>
              <a href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="btn-primary text-sm text-center">
                Start Free Trial
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-24 sm:pt-36 sm:pb-32">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ivory via-sage/5 to-ivory" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-sage/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-gold/5 blur-3xl" />
          {/* Elegant decorative lines */}
          <svg className="absolute top-20 left-10 h-64 w-64 text-sage/5" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M40 180 Q60 120 100 100 Q140 80 160 20" />
            <path d="M20 160 Q50 100 100 80 Q150 60 180 40" />
          </svg>
          <svg className="absolute bottom-20 right-10 h-48 w-48 text-sage/5" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M40 180 Q60 120 100 100 Q140 80 160 20" />
            <path d="M20 160 Q50 100 100 80 Q150 60 180 40" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="animate-fade-up text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl lg:text-7xl">
              The Ultimate Command Center for{" "}
              <span className="gradient-text">Wedding Coordinators</span>
            </h1>

            <p className="animate-fade-up animation-delay-200 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-warm-gray sm:text-xl">
              Replace spreadsheets, docs, and binders with one elegant dashboard. Manage unlimited weddings, 
              timelines, vendors, and guests — all in one place.
            </p>

            <div className="animate-fade-up animation-delay-300 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="/dashboard" className="btn-gold px-8 py-4 text-base font-semibold shadow-lg shadow-gold/20">
                Start Free Trial
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#how-it-works" className="text-sm font-medium text-warm-gray underline underline-offset-4 decoration-sage/40 transition-colors hover:text-charcoal hover:decoration-sage">
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="section-heading">
              Everything you need,{" "}
              <span className="gradient-text">nothing you don't</span>
            </h2>
            <p className="section-subheading mx-auto">
              From the first consultation to the final bouquet toss, Aisle HQ keeps every detail organized,
              every vendor connected, and every timeline on track.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 - Dashboard */}
            <div className="card group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage/10 text-sage transition-colors group-hover:bg-sage/20">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">Dashboard Overview</h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                See every wedding at a glance with countdowns, today's tasks, and revenue overview.
              </p>
            </div>

            {/* Feature 2 - AI Timeline */}
            <div className="card group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage/10 text-sage transition-colors group-hover:bg-sage/20">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">AI Timeline Builder</h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                Generate professional wedding-day timelines in seconds. Drag and drop to customize.
              </p>
            </div>

            {/* Feature 3 - Vendors */}
            <div className="card group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage/10 text-sage transition-colors group-hover:bg-sage/20">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">Vendor Management</h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                Store contacts, contracts, payment status, and arrival times. Call or email with one tap.
              </p>
            </div>

            {/* Feature 4 - Guests */}
            <div className="card group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage/10 text-sage transition-colors group-hover:bg-sage/20">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">Guest Management</h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                Track RSVPs, meals, allergies, and seating — all in one elegant table.
              </p>
            </div>

            {/* Feature 5 - Tasks */}
            <div className="card group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage/10 text-sage transition-colors group-hover:bg-sage/20">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">Task Automation</h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                Auto-generated checklists from 12 months out to wedding day. Never miss a detail.
              </p>
            </div>

            {/* Feature 6 - Wedding Day */}
            <div className="card group">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage/10 text-sage transition-colors group-hover:bg-sage/20">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">Wedding Day Mode</h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                A clean mobile interface for the big day. Timeline, contacts, emergencies at your fingertips.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="section-heading">
              <span className="gradient-text">Three simple steps</span> to streamline your workflow
            </h2>
            <p className="section-subheading mx-auto">
              Getting started with Aisle HQ takes minutes. Here's how it works.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/10">
                <span className="font-serif text-2xl font-bold text-sage">1</span>
              </div>
              <div className="mt-2 hidden justify-center md:flex">
                <div className="h-px w-full max-w-[120px] bg-gradient-to-r from-transparent via-sage/40 to-transparent" />
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-charcoal">Create a Wedding</h3>
              <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                Add the couple's names, wedding date, venue, and key details. Your dashboard populates instantly with a timeline, task list, and vendor slots.
              </p>
              <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-gold/30" />
            </div>

            {/* Step 2 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/10">
                <span className="font-serif text-2xl font-bold text-sage">2</span>
              </div>
              <div className="mt-2 hidden justify-center md:flex">
                <div className="h-px w-full max-w-[120px] bg-gradient-to-r from-transparent via-sage/40 to-transparent" />
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-charcoal">Invite Your Team</h3>
              <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                Add vendors, venue staff, and your planning team. Assign tasks, share timelines, and keep everyone aligned — all from one platform.
              </p>
              <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-gold/30" />
            </div>

            {/* Step 3 */}
            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/10">
                <span className="font-serif text-2xl font-bold text-sage">3</span>
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-charcoal">Manage from One Dashboard</h3>
              <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                Track every detail from countdowns to budgets. On wedding day, switch to Day Mode for a mobile-optimized command center.
              </p>
              <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-gold/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="section-heading">
              Simple,{" "}
              <span className="gradient-text">transparent pricing</span>
            </h2>
            <p className="section-subheading mx-auto">
              Choose the plan that fits your business. All plans include a 14-day free trial — no credit card required.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Starter */}
            <div className="card flex flex-col">
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-semibold text-charcoal">Starter</h3>
                <p className="mt-1 text-sm text-warm-gray">For solo planners just getting started</p>
              </div>
              <div className="mb-6">
                <span className="font-serif text-4xl font-bold text-charcoal">$29</span>
                <span className="ml-1 text-sm text-warm-gray">/month</span>
              </div>
              <ul className="mb-8 flex flex-col gap-3">
                {["5 weddings", "1 user", "Timeline builder", "Vendor management", "Guest management", "Budget tracker", "Email support"].map(
                  (feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-warm-gray">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  )
                )}
              </ul>
              <a href="/dashboard" className="btn-outline mt-auto w-full text-center">
                Start Free Trial
              </a>
            </div>

            {/* Professional - Featured */}
            <div className="card-elevated relative flex flex-col border-2 border-gold/30">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center rounded-full bg-gold px-4 py-1 text-xs font-semibold text-charcoal shadow-sm">
                  Most Popular
                </span>
              </div>
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-semibold text-charcoal">Professional</h3>
                <p className="mt-1 text-sm text-warm-gray">For growing planning businesses</p>
              </div>
              <div className="mb-6">
                <span className="font-serif text-4xl font-bold text-charcoal">$79</span>
                <span className="ml-1 text-sm text-warm-gray">/month</span>
              </div>
              <ul className="mb-8 flex flex-col gap-3">
                {["Unlimited weddings", "Up to 3 users", "AI timeline generation", "Vendor management", "Guest management", "Budget tracker", "Wedding Day Mode", "Priority email support"].map(
                  (feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-warm-gray">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  )
                )}
              </ul>
              <a href="/dashboard" className="btn-gold mt-auto w-full text-center shadow-lg shadow-gold/20">
                Start Free Trial
              </a>
            </div>

            {/* Studio */}
            <div className="card flex flex-col">
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-semibold text-charcoal">Studio</h3>
                <p className="mt-1 text-sm text-warm-gray">For full-service planning studios and teams</p>
              </div>
              <div className="mb-6">
                <span className="font-serif text-4xl font-bold text-charcoal">$149</span>
                <span className="ml-1 text-sm text-warm-gray">/month</span>
              </div>
              <ul className="mb-8 flex flex-col gap-3">
                {["Unlimited weddings", "Unlimited users", "AI timeline generation", "Vendor management", "Guest management", "Budget tracker", "Wedding Day Mode", "Priority support", "Custom branding", "API access"].map(
                  (feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-warm-gray">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  )
                )}
              </ul>
              <a href="/dashboard" className="btn-outline mt-auto w-full text-center">
                Start Free Trial
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="start" className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <h2 className="section-heading">
            Ready to transform your{" "}
            <span className="gradient-text">workflow?</span>
          </h2>
          <p className="section-subheading mx-auto">
            Join the waitlist to be the first to know when we go live, and get exclusive early-adopter pricing.
          </p>

          <div className="mt-10">
            <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg border border-sage/30 bg-warm-white px-4 py-3 text-sm text-charcoal placeholder:text-warm-gray-light focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
              />
              <button className="btn-gold whitespace-nowrap px-8 py-3 text-sm font-semibold shadow-lg shadow-gold/20">
                Get Early Access
              </button>
            </div>
            <p className="mt-4 text-xs text-warm-gray-light">
              No credit card required. No spam — we'll only email you about Aisle HQ.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-sage/20 bg-ivory">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <a href="/" className="flex items-center gap-2">
                <span className="text-2xl">💒</span>
                <span className="font-serif text-lg font-semibold text-charcoal">
                  {businessName}
                </span>
              </a>
              <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                The premium command center for professional wedding coordinators.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-warm-gray-light">Product</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {["Features", "Pricing", "FAQ", "Changelog"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-warm-gray transition-colors hover:text-charcoal">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-warm-gray-light">Company</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {["About", "Blog", "Careers", "Contact"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-warm-gray transition-colors hover:text-charcoal">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-warm-gray-light">Legal</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-warm-gray transition-colors hover:text-charcoal">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center border-t border-sage/20 pt-8 gap-2 sm:flex-row sm:gap-4">
            <p className="text-xs text-warm-gray-light">
              &copy; {new Date().getFullYear()} {businessName}. All rights reserved.
            </p>
            <span className="hidden text-xs text-warm-gray-light sm:inline">·</span>
            <p className="text-xs text-warm-gray-light">
              Built with{" "}
              <a href="https://cto.new" className="underline hover:text-charcoal transition-colors">
                cto.new
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}