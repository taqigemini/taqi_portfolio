import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"
import PageTransition from "@/components/page-transition"
import ScrollToTop from "@/components/scroll-to-top"
import CursorEffect from "@/components/cursor-effect"
import ScrollProgress from "@/components/scroll-progress"
import SplashScreen from "@/components/splash-screen"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Taqi Mirza | Software Engineer & AI/ML Developer",
  description: "Portfolio website of Taqi Mirza, a Software Engineer specializing in AI/ML development",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SplashScreen />
          <ScrollProgress />
          <CursorEffect />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <PageTransition>
              <div className="flex-1">{children}</div>
            </PageTransition>
            <Footer />
          </div>
          <ScrollToTop />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}



import './globals.css'