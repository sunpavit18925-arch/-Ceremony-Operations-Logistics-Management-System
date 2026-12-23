import "./globals.css";
import "./responsive.css";
import React, { ReactNode } from "react";
import { DemoProvider } from "@/context/DemoContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThemeToggle from "@/components/layout/ThemeToggle";
import BackendWakeupOverlay from "@/components/layout/BackendWakeupOverlay";
import { themeInitScript } from "@/lib/theme";

export const metadata = {
  title: "ระบบบริหารจัดการพิธีการและโลจิสติกส์",
  description: "ระบบบริหารจัดการพิธีการและโลจิสติกส์ ศูนย์เทคโนโลยีสารสนเทศ (Full Stack TypeScript Portfolio Demo)",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th" data-scroll-behavior="smooth" data-bs-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <DemoProvider>
          <BackendWakeupOverlay />
          <Navbar />
          {children}
          <Footer />
        </DemoProvider>
        <ThemeToggle />
      </body>
    </html>
  );
}

