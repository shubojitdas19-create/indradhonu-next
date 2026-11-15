import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Manrope, Newsreader } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const bodoni = Newsreader({
  variable: "--font-bodoni",
  style: ["normal", "italic"],
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const anek = Anek_Bangla({
  variable: "--font-anek",
  subsets: ["bengali", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indradhonu Art Academy | ইন্দ্রধনু আর্ট অ্যাকাডেমি — Art Classes in Kolkata",
  description:
    "Indradhonu Art Academy, Haltu, Kolkata — pencil sketch, water colour, oil pastel, oil & acrylic painting, fabric painting and craft courses for kids and adults, with board exams and online classes. Shop original student artwork.",
  keywords: [
    "art school Kolkata",
    "drawing classes Haltu",
    "Indradhonu Art Academy",
    "painting classes for kids Kolkata",
    "online drawing classes",
  ],
  icons: { icon: "/images/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#f8f4ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${bodoni.variable} ${anek.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
