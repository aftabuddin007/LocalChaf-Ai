// src/app/layout.js
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import SmoothScroll from "@/components/common/SmoothScroll";
import AIChatbot from "@/components/common/AIChatbot";
import LiveActivity from "@/components/common/LiveActivity";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LocalChef AI | Empowering Bangladesh's Home Chefs with AI",
  description:
    "AI-powered marketplace connecting home chefs and food lovers across Bangladesh. Personalized food recommendations, nutrition insights, demand forecasting, and business intelligence for home chefs.",
  keywords: [
    "LocalChef AI",
    "home chef Bangladesh",
    "AI food recommendation",
    "homemade food delivery Dhaka",
    "FoodTech Bangladesh",
    "home chef marketplace",
    "AI meal recommendation",
    "Bangladesh food startup",
  ],
  authors: [{ name: "LocalChef AI Team" }],
  creator: "LocalChef AI",
  publisher: "LocalChef AI",
  metadataBase: new URL("https://localchef.ai"),
  openGraph: {
    type: "website",
    locale: "en_BD",
    url: "https://localchef.ai",
    siteName: "LocalChef AI",
    title: "LocalChef AI — Empowering Home Chefs with AI Across Bangladesh",
    description:
      "Discover trusted homemade meals from talented home chefs near you. AI-powered recommendations, nutrition tracking, and chef business intelligence — all in one platform.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "LocalChef AI — Homemade Food Marketplace Bangladesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LocalChef AI — Empowering Home Chefs with AI",
    description:
      "AI-powered homemade food marketplace connecting home chefs and food lovers across Bangladesh.",
    images: [
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1200&q=80",
    ],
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
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-brand-dark text-slate-100 font-sans antialiased">
        <SmoothScroll>
          {children}
          <Toaster position="top-right" theme="dark" closeButton />
          <AIChatbot />
          <LiveActivity />
        </SmoothScroll>
      </body>
    </html>
  );
}
