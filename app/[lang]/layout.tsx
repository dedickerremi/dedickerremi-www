import { GoogleAnalytics } from "@next/third-parties/google"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { CountryCode } from "@/lib/dictionaries/dictionaries"
import { Settings } from "@/settings"
import "../globals.css"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-body" })
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" })

export const metadata: Metadata = {
  metadataBase: new URL(Settings.siteUrl),
}

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fr" }]
}

export default function RootLayout({
  children,
  params: { lang },
}: Readonly<{
  children: React.ReactNode
  params: { lang: CountryCode }
}>) {
  return (
    <html lang={lang} className={`${inter.variable} ${mono.variable}`}>
      <body>
        {children}
        <GoogleAnalytics gaId="G-EJMZL9Z45F" />
      </body>
    </html>
  )
}
