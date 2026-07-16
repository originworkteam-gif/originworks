import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studio — Websites, Ad Creative & Film for Brands",
  description:
    "A studio for brands and restaurants that want their digital presence to feel as considered as everything else they make.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
