import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Piyush Yadav - React Native Developer | Mobile & Web Apps",
  description: "Experienced React Native developer specializing in building high-performance cross-platform mobile applications for Android and iOS. Explore my projects and expertise.",
  keywords: "React Native, Mobile Developer, Android, iOS, JavaScript, TypeScript, Web Developer",
  authors: [{ name: "Piyush Yadav" }],
  creator: "Piyush Yadav",
  generator: "v0.app",
  openGraph: {
    title: "Piyush Yadav - React Native Developer",
    description: "Building exceptional mobile experiences with React Native",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
