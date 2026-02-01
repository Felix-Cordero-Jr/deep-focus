/**
 * =========================================================
 * app/layout.tsx
 * Root layout (applies to all routes)
 * =========================================================
 */
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deep Focus",
  description: "A deep focus app built with Next.js + Supabase"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="mx-auto max-w-5xl px-4">
          {children}
        </div>
      </body>
    </html>
  );
}
