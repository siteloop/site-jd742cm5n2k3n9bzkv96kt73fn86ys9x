import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sausage Dog",
  description: "Long of body, short of leg, big of heart.",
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
