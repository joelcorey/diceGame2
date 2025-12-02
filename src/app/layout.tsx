import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dice Game 2",
  description: "A simple dungeon crawler",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts: Cinzel (Headings) and Lato (Body) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Lato:wght@400;700&display=swap" rel="stylesheet" />
        
        {/* Bootstrap CDN REMOVED: Using Tailwind CSS only for styling */}
      </head>
      <body>{children}</body>
    </html>
  );
}
