import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "NJ Child & Ortho Speciality Clinic | Tiruchirappalli",
  description: "Top-rated pediatric and orthopedic clinic in Trichy. 4.9★ on Google. Expert child healthcare and bone/joint treatment. Call +91 84281 66810.",
  keywords: ["child specialist trichy", "ortho clinic tiruchirappalli", "pediatrician trichy", "NJ clinic palakarai"],
  openGraph: {
    title: "NJ Child & Ortho Speciality Clinic",
    description: "4.9★ · 218 Google Reviews · Trichy's trusted pediatric & orthopedic clinic",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${dmSans.variable} ${playfairDisplay.variable}`}>
      <body className="antialiased font-body bg-bg text-text-dark">
        {children}
      </body>
    </html>
  );
}
