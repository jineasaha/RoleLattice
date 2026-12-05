import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RoleLattice",
  description: "Career discovery, under construction",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-canvas text-brand-900 antialiased">
        {children}
      </body>
    </html>
  );
}
