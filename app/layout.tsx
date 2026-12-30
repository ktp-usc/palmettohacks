import type { Metadata, Viewport } from "next";
import { DM_Sans, Fredoka } from "next/font/google";
import "./globals.css";
import React from "react";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", weight: ["500", "600", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

export const metadata: Metadata = {
    title: "PalmettoHacks 2027 - Hosted by Kappa Theta Pi",
    description: "PalmettoHacks 2027 is a hackathon hosted by Kappa Theta Pi in the Swearingen Building (301 Main St, Columbia, SC 29208) at the University of South Carolina on March 20, 2027. A hackathon for every major: team up, pitch an idea, and build something real."
};

export const viewport: Viewport = { themeColor: "#241a52" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${fredoka.variable} ${dmSans.variable}`}>
        <body className="bg-night font-sans text-cream antialiased">{ children }</body>
        </html>
    );
}
