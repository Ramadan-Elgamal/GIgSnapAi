import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";

import "../index.css";
import Providers from "@/components/providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gigsnap.ai"),
  title: {
    template: "%s | GigSnap AI",
    default: "GigSnap AI | High-Converting Thumbnails in Seconds",
  },
  description: "The AI engine that transforms your raw work into high-converting portfolio assets. Stop losing gigs to bad thumbnails.",
  keywords: ["AI thumbnail generator", "portfolio thumbnails", "freelance portfolio", "fiverr thumbnails", "upwork thumbnails"],
  openGraph: {
    title: "GigSnap AI | High-Converting Thumbnails in Seconds",
    description: "The AI engine that transforms your raw work into high-converting portfolio assets.",
    url: "https://gigsnap.ai",
    siteName: "GigSnap AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GigSnap AI Demo Interface",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GigSnap AI",
    description: "The AI engine that transforms your raw work into high-converting portfolio assets.",
    images: ["/og-image.png"],
    creator: "@gigsnapai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${bricolage.variable} font-sans antialiased`}>
        <Providers>
          <div className="flex min-h-svh flex-col">
            <main className="flex-1">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
