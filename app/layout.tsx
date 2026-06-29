import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jerry Torres | Full-Stack & Cloud Software Engineer",
  description:
    "Portfolio and resume site for Jerry Torres, a full-stack and cloud software engineer focused on backend systems, AWS serverless architecture, reliability, and production support.",
  openGraph: {
    title: "Jerry Torres | Full-Stack & Cloud Software Engineer",
    description:
      "Backend, cloud, reliability, and production systems experience across Java, Spring Boot, AWS, and operational support.",
    type: "website",
    url: "https://example.com",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
