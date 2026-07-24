import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL("https://mohamedhamed-portfolio.vercel.app"),
  title: "Mohamed Hamed | Data Analyst & AI-Assisted Web Developer",
  description:
    "Mohamed Hamed — Data Analyst, Power BI Developer and AI-Assisted Web Developer. I transform raw data into business decisions using Excel, Power BI, SQL Server and Python, and build modern websites with AI-powered workflows and prompt engineering.",
  keywords: [
    "Mohamed Hamed",
    "Data Analyst",
    "Power BI Developer",
    "Excel Expert",
    "SQL Server",
    "Python",
    "Business Intelligence",
    "Data Visualization",
    "AI-Assisted Development",
    "Prompt Engineering",
    "Web Developer",
    "Data Analyst Portfolio"
  ],
  authors: [{ name: "Mohamed Hamed" }],
  openGraph: {
    title: "Mohamed Hamed | Data Analyst & AI-Assisted Web Developer",
    description: "I transform raw data into business decisions — and ideas into modern, AI-built websites.",
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_EG"
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Hamed | Data Analyst & AI-Assisted Web Developer",
    description: "I transform raw data into business decisions — and ideas into modern, AI-built websites."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-navy-950 font-body antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
