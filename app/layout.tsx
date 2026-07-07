import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "ADNAN_OS v2.0 - Adnan Kamal Portfolio",
  description: "Retro AI Workstation / Operating System portfolio of Adnan Kamal, AI & Data Science Student. Featuring Machine Learning models, Research papers, and LLM engineering.",
  keywords: ["Adnan Kamal", "AI & Data Science Student", "Machine Learning Portfolio", "Retro Workstation Portfolio", "Tailwind Portfolio OS"],
  authors: [{ name: "Adnan Kamal" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ibmPlexMono.variable} h-full select-none`}>
      <body className="h-full bg-retro-bg text-retro-text font-mono antialiased overflow-hidden crt">
        <div className="h-full w-full crt-screen relative flex flex-col">
          <div className="scanline-bar" />
          {children}
        </div>
      </body>
    </html>
  );
}
