import type { Metadata, Viewport } from "next";
import { Noto_Sans, Noto_Sans_Mono, VT323 } from "next/font/google";
import Script from "next/script";
import { bootInitScript } from "@/lib/boot";
import { settingsInitScript } from "@/lib/settings";
import "./globals.css";
import "./os.css";

const sans = Noto_Sans({ variable: "--font-sans", subsets: ["latin"], weight: "variable" });
const dos = VT323({ variable: "--font-dos", subsets: ["latin"], weight: "400" });
const mono = Noto_Sans_Mono({ variable: "--font-mono", subsets: ["latin"], weight: "variable", preload: false });

const title = "Sugeeth Jayaraj S A | Developer & Innovator";
const description = "Portfolio of Sugeeth Jayaraj S A — developer, innovator, and student at VIT Chennai. Projects, writing, and ways to get in touch.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sugeeth.dev"),
  title: { default: title, template: "%s | Sugeeth Jayaraj" },
  description,
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-64x64.png", sizes: "64x64", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: { type: "website", siteName: "Sugeeth Jayaraj S A", title, description, url: "https://sugeeth.dev" },
  twitter: { card: "summary_large_image", title, description },
  alternates: {
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "LLM-friendly site index (llms.txt)" },
        { url: "/llms-full.txt", title: "Complete LLM-friendly portfolio (llms-full.txt)" },
      ],
    },
  },
};

export const viewport: Viewport = { themeColor: "#1d1d1d" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`dark ${sans.variable} ${dos.variable} ${mono.variable}`}>
      <body>
        <Script id="boot-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: settingsInitScript + bootInitScript }} />
        {children}
      </body>
    </html>
  );
}

