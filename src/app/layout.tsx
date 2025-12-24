import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "MumCircle | Gentle Guidance for New Mothers",
  description:
    "MumCircle is a supportive space for first-time and young mums, offering honest answers, emotional check-ins, and reassuring AI companionship.",
  openGraph: {
    title: "MumCircle | Gentle Guidance for New Mothers",
    description:
      "Honest answers, emotional support, and AI reassurance inspired by real mums' lived experiences.",
    url: "https://agentic-6c2e4c58.vercel.app",
    siteName: "MumCircle",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MumCircle | Gentle Guidance for New Mothers",
    description:
      "Honest answers, emotional support, and AI reassurance inspired by real mums' lived experiences.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-peach-50 antialiased">
        {children}
      </body>
    </html>
  );
}
