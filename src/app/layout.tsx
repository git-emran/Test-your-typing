import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetBrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetBrains",
})

export const metadata: Metadata = {
  title: "Test Your Typing",
  description: "Typing test for everyone",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetBrains.variable}>
      <body
      >
        {children}
      </body>
    </html>
  );
}
