import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CorridorWatch — Stellar Anchor Comparison",
  description:
    "Live fee and FX rate comparison dashboard for Stellar anchors. Find the best corridor for your cross-border payment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-cw-bg text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}