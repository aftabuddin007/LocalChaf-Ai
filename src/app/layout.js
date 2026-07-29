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
  description: "AI-powered marketplace connecting home chefs and food lovers across Bangladesh. Personalized recommendations, nutrition insights, and business intelligence.",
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

