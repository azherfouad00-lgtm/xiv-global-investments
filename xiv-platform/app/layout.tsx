
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "XIV GLOBAL INVESTMENTS",
  description: "A global investment vision built on enduring value.",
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
