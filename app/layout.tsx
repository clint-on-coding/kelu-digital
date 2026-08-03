import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kelu Digital",
  description: "The Future of Digital News",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}