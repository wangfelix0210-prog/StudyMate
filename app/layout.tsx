import type { Metadata } from "next";
import "./globals.css";
import LocaleSwitch from "./locale-switch";

export const metadata: Metadata = {
  title: "StudyMate — Study better, together",
  description: "Find a compatible UNSW study partner by course, availability and study style. Join the free StudyMate pilot.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}<LocaleSwitch /></body>
    </html>
  );
}
