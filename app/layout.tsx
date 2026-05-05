import type { Metadata } from "next";
import { Playfair_Display, DM_Serif_Text } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSerif = DM_Serif_Text({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "King's Cut Barbershop — Premium Grooming",
  description:
    "Classic cuts, modern style. Walk in or book your appointment at King's Cut Barbershop.",
  openGraph: {
    title: "King's Cut Barbershop",
    description: "Classic cuts, modern style.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSerif.variable}`}>
      <body className="bg-ink text-cream antialiased">{children}</body>
    </html>
  );
}
