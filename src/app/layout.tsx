import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar"; // 👈 path updated

export const metadata: Metadata = {
  title: "Intazar Khan Website",
  description: "Professional Next.js 15 website structure",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {/* Navbar imported from src/components */}
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-8">{children}</main>
        <footer className="bg-gray-900 text-white text-center py-4">
          © {new Date().getFullYear()} Intazar Khan. All Rights Reserved.
        </footer>
      </body>
    </html>
  );
}
