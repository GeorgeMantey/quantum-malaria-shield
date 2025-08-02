import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { I18nProvider } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quantum Malaria Shield - AI-Powered Protection System",
  description: "Advanced AI-powered malaria detection and prevention system for Dubai International Airport, leveraging quantum computing and real-time threat intelligence.",
  keywords: ["Quantum Malaria Shield", "AI", "Malaria Detection", "Dubai Airport", "Quantum Computing", "Health Screening", "Disease Prevention"],
  authors: [{ name: "Quantum Malaria Shield Team" }],
  openGraph: {
    title: "Quantum Malaria Shield",
    description: "AI-powered malaria detection and prevention system",
    url: "https://quantum-malaria-shield.com",
    siteName: "Quantum Malaria Shield",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quantum Malaria Shield",
    description: "AI-powered malaria detection and prevention system",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
