import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sant Maalik Memorial Institute (SMMI), Gaya",
  description:
    "Official website of Sant Maalik Memorial Institute (SMMI), Gaya. NCTE recognised teacher training institute offering B. Ed. programmes.",
  keywords: [
    "Sant Maalik Memorial Institute",
    "SMMI Gaya",
    "Teacher Training Bihar",
    "B.Ed. Admission Gaya",
    "B.Ed. Application Form",
    "Attendance Report SMMI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
