import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { QueryProvider } from "@/components/providers/query-provider"
import { Navbar } from "@/components/layout/navbar"
import { Toaster } from "@/components/ui/toaster"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mini Social App",
  description: "A mini social media application built with Next.js",
  generator: 'mini-social-app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <ErrorBoundary>
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <QueryProvider>
              <AuthProvider>
                <div className="min-h-screen bg-background">
                  <Navbar />
                  <main className="pb-8">{children}</main>
                </div>
                <Toaster />
              </AuthProvider>
            </QueryProvider>
          </Suspense>
        </ErrorBoundary>
      </body>
    </html>
  )
}
