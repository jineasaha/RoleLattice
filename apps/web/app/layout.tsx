import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RoleLattice",
  description: "A more considered space for career discovery.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-canvas font-sans text-brand-900 antialiased">
        {children}
      </body>
    </html>
  );
}
