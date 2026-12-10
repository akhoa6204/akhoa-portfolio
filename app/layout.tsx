import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Phudu } from "next/font/google";
import "./globals.css";
import { InitialLoader } from "@/components/ui/initial-loader";
import { Header } from "@/components/home-page/header";
import { Footer } from "@/components/home-page/footer";
import { getBranchData } from "@/lib/portfolio-data";
import { Profile } from "@/types/portfolio";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";

const phudu = Phudu({
  variable: "--font-phudu",
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800", "900"],
});
const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AKhoaIsMe - Fullstack Developer",
    template: "%s | AKhoaIsMe",
  },
  description:
    "Portfolio of Phan Nguyễn Anh Khoa, a Full-stack Developer building maintainable web applications.",
  keywords: [
    "Phan Nguyễn Anh Khoa",
    "Full-stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Spring Boot Developer",
    "Da Nang Developer",
  ],
  authors: [{ name: "Phan Nguyễn Anh Khoa" }],
  creator: "Phan Nguyễn Anh Khoa",
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/images/logo.svg", type: "image/svg+xml" },
      { url: "/images/logo.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/images/logo.png",
    apple: "/images/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2540",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const profile = await getBranchData<Profile>("profile");
  return (
    <html lang="en">
      <body
        className={`${phudu.variable} ${beVietnam.variable} antialiased`}
      >
        <Header profile={profile} />
        <InitialLoader />
        {children}
        <Footer profile={profile} />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
