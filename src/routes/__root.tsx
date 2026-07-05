import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Aisle HQ — Wedding Planning Platform for Professionals" },
      {
        name: "description",
        content:
          "Replace spreadsheets, docs, and binders with one elegant dashboard. Manage unlimited weddings, timelines, vendors, and guests — all in one place.",
      },
      { name: "theme-color", content: "#FFFAF5" },
      { property: "og:title", content: "Aisle HQ — Wedding Planning Platform for Professionals" },
      {
        property: "og:description",
        content:
          "Replace spreadsheets, docs, and binders with one elegant dashboard. Manage unlimited weddings, timelines, vendors, and guests — all in one place.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap",
      },
      { rel: "icon", href: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💒</text></svg>" },
    ],
  }),
  notFoundComponent: () => (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-ivory px-6">
      <h1 className="font-serif text-6xl font-bold text-sage">404</h1>
      <p className="text-lg text-warm-gray">Page not found</p>
      <a href="/" className="btn-primary mt-4">Go home</a>
    </div>
  ),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-ivory">
        {children}
        <Scripts />
      </body>
    </html>
  );
}