import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CompareProvider } from "@/context/CompareContext";
import CompareBar from "@/components/CompareBar";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CollegeFind — Discover Your Future",
  description: "Search, compare and discover the best colleges in India",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <CompareProvider>
          <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
            <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
              <Link href="/" className="font-bold text-xl text-blue-600">
                CollegeFind
              </Link>
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Colleges
                </Link>
                <Link href="/compare" className="hover:text-blue-600 transition-colors">
                  Compare
                </Link>
              </div>
            </div>
          </nav>
          <main className="pb-24">{children}</main>
          <CompareBar />
        </CompareProvider>
      </body>
    </html>
  );
}
