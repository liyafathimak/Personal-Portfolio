import type { Metadata } from "next";
import { Pixelify_Sans, Caveat, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const pixelFont = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixel",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const handwrittenFont = Caveat({
  subsets: ["latin"],
  variable: "--font-handwritten",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sansFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Liya Fathima K | Computer Science Student, Community Builder & Product Enthusiast",
  description: "Personal portfolio of Liya Fathima K — B.Tech CSE student, TinkerHub WIT Volunteer, IEDC/IIC Coordinator, and Creative Technologist building impactful products and ecosystems.",
  keywords: [
    "Liya Fathima K",
    "Portfolio",
    "Computer Science",
    "TinkerHub Women In Tech",
    "IEDC MESCE",
    "Frontend Engineer",
    "Product Enthusiast",
    "Digital Pookalam",
    "Kerala Tech Community"
  ],
  authors: [{ name: "Liya Fathima K", url: "https://github.com/liyafathimak" }],
  openGraph: {
    title: "Liya Fathima K | Portfolio",
    description: "Bridging technical engineering with product ideation, student startup ecosystems, and women-in-tech initiatives.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pixelFont.variable} ${handwrittenFont.variable} ${sansFont.variable} ${monoFont.variable} scroll-smooth`}
    >
      <body className="font-sans-custom min-h-screen text-[#121214] dark:text-[#f3f4f6] selection:bg-[#ffd028] selection:text-black">
        {children}
      </body>
    </html>
  );
}
