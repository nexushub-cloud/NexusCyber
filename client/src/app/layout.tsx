import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MatrixRain from "../components/MatrixRain";
import ParticleBg from "../components/ParticleBg";
import LoadingScreen from "../components/LoadingScreen";
import { AuthProvider } from "../hooks/useAuth";
import { ToastProvider } from "../components/Toast";

export const metadata: Metadata = {
  title: "NexusCyber Hub - Multi-functional Cyber & Developer Portal",
  description: "Futuristic portal containing developer tools, gaming calculators, security checkers, digital code shop, blog, and robust cybersecurity logs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;900&family=Share+Tech+Mono&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen flex flex-col relative select-none">
        {/* CRT Scanline styling effect */}
        <div className="scanlines" />

        <AuthProvider>
          <ToastProvider>
            {/* Terminal hacking load splash screen */}
            <LoadingScreen />

            {/* Canvas backgrounds */}
            <MatrixRain />
            <ParticleBg />

            {/* Navigation Header */}
            <Header />

            {/* Subpage content wrappers */}
            <main className="flex-1 flex flex-col relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>

            {/* Navigation Footer */}
            <Footer />
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
