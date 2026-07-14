import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const viewport: Viewport = {
  themeColor: "#030712",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shridar.dev"),
  title: {
    default: "Shridhar | Full Stack Developer & ECE Engineer Portfolio",
    template: "%s | Shridhar",
  },
  description:
    "Portfolio of Shridhar, a final-year Electronics and Communication Engineering student pivoting into Full Stack Web Development. Showcasing real IoT platforms, compiler design, AI integrations, and coding metrics.",
  keywords: [
    "Shridhar",
    "Full Stack Developer",
    "Software Engineer Portfolio",
    "ECE Student Developer",
    "IoT Developer Portfolio",
    "Next.js Developer India",
    "TypeScript Developer",
  ],
  authors: [{ name: "Shridhar" }],
  creator: "Shridhar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shridhar.dev", // Placeholder domain
    title: "Shridhar | Full Stack Developer & ECE Engineer Portfolio",
    description:
      "Explore Shridhar's engineering projects, IoT dashboards, software platforms, and coding stats. A final-year ECE student building high-performance web systems.",
    siteName: "Shridhar Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shridhar - Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shridhar | Full Stack Developer Portfolio",
    description:
      "Explore Shridhar's engineering projects, IoT dashboards, software platforms, and coding stats.",
    images: ["/og-image.png"],
    creator: "@shridhar", // Placeholder
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://shridhar.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-slate-950 text-gray-100`}>
        {children}
      </body>
    </html>
  );
}
