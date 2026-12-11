import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const plexSans = IBM_Plex_Sans({ variable: "--font-plex-sans", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500", "600"] });
const plexSerif = IBM_Plex_Serif({
  variable: "--font-plex-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const description =
  "Shaun Barry — mortgage lending professional (Refi.com / Veterans United) building borrower-first AI for the mortgage industry. Based in the Clarkston, Michigan area.";

export const metadata: Metadata = {
  title: "Shaun Barry — Mortgage and AI Technology",
  description,
  openGraph: {
    title: "Shaun Barry — Mortgage and AI Technology",
    description,
    type: "profile",
  },
  twitter: { card: "summary_large_image", title: "Shaun Barry — Mortgage and AI Technology", description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plexSans.variable} ${plexMono.variable} ${plexSerif.variable} no-js antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }}
        />
      </head>
      <body className="grain min-h-dvh font-sans">{children}</body>
    </html>
  );
}
