import type { Metadata, Viewport } from "next";
import { Inter, Ubuntu_Sans, Ubuntu_Sans_Mono, VT323 } from "next/font/google";
import Script from "next/script";
import { bootInitScript } from "@/lib/boot";
import { settingsInitScript } from "@/lib/settings";
import "./globals.css";
import "./os.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sans = Ubuntu_Sans({ variable: "--font-sans", subsets: ["latin"], weight: "variable" });
const dos = VT323({ variable: "--font-dos", subsets: ["latin"], weight: "400" });
const mono = Ubuntu_Sans_Mono({ variable: "--font-mono", subsets: ["latin"], weight: "variable", preload: false });

const title = "Sugeeth Jayaraj S A | Developer & Innovator";
const description = "Portfolio of Sugeeth Jayaraj S A — developer, innovator, and student at VIT Chennai. Projects, writing, and ways to get in touch.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sugeethjsa.com"),
  title: { default: title, template: "%s | Sugeeth Jayaraj" },
  description,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
  },
  openGraph: { type: "website", siteName: "Sugeeth Jayaraj S A", title, description, url: "https://sugeethjsa.com" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#1d1d1d" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`dark ${inter.variable} ${sans.variable} ${dos.variable} ${mono.variable}`}>
      <body>
        <Script id="boot-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: settingsInitScript + bootInitScript }} />
        {children}
      </body>
    </html>
  );
}

