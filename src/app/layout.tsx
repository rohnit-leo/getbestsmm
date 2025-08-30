import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GetBestSMM - Delhi NCR's Best Social Media Management Company",
  description: "Grow your brand with GetBestSMM. We specialize in social media management, branding, and digital marketing solutions in Delhi NCR.",
  keywords: "social media management, digital marketing, branding, Delhi NCR, social media agency",
  authors: [{ name: "GetBestSMM" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
