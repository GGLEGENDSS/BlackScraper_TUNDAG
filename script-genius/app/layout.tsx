import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter for professional look
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ScriptGenius",
  description: "Professional Anime Script Generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="min-h-screen bg-background text-foreground bg-[url('/grid.svg')] bg-fixed">
          {children}
        </div>
      </body>
    </html>
  );
}
