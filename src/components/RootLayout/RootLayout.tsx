import { Space_Grotesk, Inter } from "next/font/google";
import { Navbar } from "@/components/common/Navbar/Navbar";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import "@/app/globals.css";
import { RootLayoutProps } from "./types";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const RootLayout = ({ children }: RootLayoutProps) => (
  <html
    lang="en"
    className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
  >
    <head>
      <JsonLd />
    </head>
    <body className="min-h-full flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">{children}</main>
    </body>
  </html>
);
