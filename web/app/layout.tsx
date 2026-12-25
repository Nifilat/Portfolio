import type { Metadata } from "next";
import { Anybody, Figtree } from "next/font/google";
import "./globals.css";

const body = Figtree({ subsets: ["latin"], variable: "--body" });
const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--display" });

export const metadata: Metadata = {
  title: "Oluwanifemi Latunde | Full-Stack Software Engineer",
  description: "Portfolio of Oluwanifemi Latunde, a full-stack software engineer in Lagos working with Go, Python, React and Next.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
