import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bloomsbury First Print Analyzer",
  description:
    "Interactive decision assistant to vet Harry Potter and the Philosopher's Stone listings against first print Bloomsbury criteria."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
