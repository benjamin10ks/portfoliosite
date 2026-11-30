import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: { default: `${site.name} — ${site.title}`, template: `%s · ${site.name}` },
  description: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${mono.variable} bg-bg font-sans text-fg antialiased`}>
        <Nav />
        <main className="mx-auto max-w-4xl px-6">{children}</main>
        <footer className="mx-auto max-w-4xl border-t border-line px-6 py-8 font-mono text-xs text-muted">
          © {new Date().getFullYear()} {site.name}
        </footer>
      </body>
    </html>
  );
}
