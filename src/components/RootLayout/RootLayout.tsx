import { Space_Grotesk, Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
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
      <GoogleAnalytics gaId="G-PE7W8G3TWK" />
    </head>
    <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
      <ThemeProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <ChatWidget />
      </ThemeProvider>
    </body>
  </html>
);
