import { Space_Grotesk, Inter } from "next/font/google";
import { Navbar } from "@/components/common/Navbar/Navbar";
import { ThemeProvider } from "@/components/common/ThemeProvider/ThemeProvider";
import { ChatWidget } from "@/components/common/ChatWidget/ChatWidget";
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

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`;

export const RootLayout = ({ children }: RootLayoutProps) => (
  <html
    lang="en"
    className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    suppressHydrationWarning
  >
    <head>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      <JsonLd />
    </head>
    <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
      <ThemeProvider>
        <Navbar />
        <main className="flex-1">{children}</main>
        <ChatWidget />
      </ThemeProvider>
    </body>
  </html>
);
