import type { Metadata } from "next";
import ClientLayout from "@/components/ClientLayout";
import "./globals.css";

export const metadata: Metadata = {
  title: "CloudNirmaan | Cloud Architecture & AI Blog",
  description: "Exploring the frontiers of cloud architecture, AI, and modern software engineering. Insights from 17+ years of building enterprise-scale solutions.",
  keywords: ["AWS", "Cloud Architecture", "AI", "Machine Learning", "Serverless", "Kubernetes", "DevOps"],
  openGraph: {
    title: "CloudNirmaan | Cloud Architecture & AI Blog",
    description: "Exploring the frontiers of cloud architecture, AI, and modern software engineering.",
    type: "website",
    locale: "en_US",
    siteName: "CloudNirmaan",
  },
  twitter: {
    card: "summary_large_image",
    title: "CloudNirmaan | Cloud Architecture & AI Blog",
    description: "Exploring the frontiers of cloud architecture, AI, and modern software engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}