import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Quran Quiz - Master the Surahs",
  description: "Test your knowledge of the Holy Quran in this interactive quiz.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <div className="min-h-screen w-full bg-gradient-to-br from-indigo-950 via-purple-950 to-indigo-950 text-white selection:bg-pink-500 selection:text-white overflow-x-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
