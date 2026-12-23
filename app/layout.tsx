import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

const inter = Inter({ subsets: ["latin"], display: "swap" })

const baseUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://indonesia-regional-api.rahmatw.my.id"
).replace(/\/$/, "")

export const metadata: Metadata = {
  title: {
    default: "Indonesia Regional API | Data 38 Provinsi, Kota, Kabupaten, Kecamatan, dan Desa",
    template: "%s | Indonesia Regional API",
  },
  description:
    "API RESTful gratis dan lengkap untuk data wilayah administratif Indonesia (Kepmendagri terbaru): 38 provinsi, 514 kota/kabupaten, 7.285 kecamatan, dan 83.762 desa/kelurahan dalam format JSON.",
  keywords: [
    "Indonesia API",
    "API wilayah Indonesia",
    "data wilayah Indonesia",
    "API provinsi Indonesia",
    "API kota kabupaten Indonesia",
    "API kecamatan desa kelurahan",
    "kode wilayah Indonesia BPS Kemendagri",
    "REST API wilayah Indonesia gratis",
    "JSON API daerah Indonesia",
    "Indonesia administrative divisions API",
  ],
  authors: [{ name: "Rahmat Wahyudi", url: "https://rahmatw.my.id" }],
  creator: "Rahmat Wahyudi",
  publisher: "Indonesia Regional API",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: "/",
    languages: {
      "id-ID": "/",
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Indonesia Regional API | Data 38 Provinsi, Kota, Kecamatan & Desa",
    description:
      "API RESTful gratis dan cepat untuk data wilayah administratif Indonesia meliputi 38 provinsi, 514 kota/kabupaten, 7.285 kecamatan, dan 83.762 desa/kelurahan.",
    url: baseUrl,
    siteName: "Indonesia Regional API",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Indonesia Regional API - Data Wilayah Administratif Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Indonesia Regional API | Data Wilayah Administratif Indonesia",
    description:
      "API gratis data 38 provinsi, 514 kota/kabupaten, 7.285 kecamatan, dan 83.762 desa/kelurahan di Indonesia.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "zb1xK8_RFyG6duy4Ap3n7VcAtNbBTI5ZuPocp68tBQ0",
    other: {
      "msvalidate.01": "DA196F3734FDE026EEC2EDC7239CA63B",
    },
  },
  category: "Technology",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Indonesia Regional API",
      description:
        "API RESTful lengkap untuk data wilayah administratif Indonesia (38 provinsi, 514 kota/kabupaten, 7.285 kecamatan, dan 83.762 desa/kelurahan).",
      inLanguage: "id-ID",
    },
    {
      "@type": "WebAPI",
      "@id": `${baseUrl}/#api`,
      name: "Indonesia Regional API",
      url: baseUrl,
      documentation: `${baseUrl}/docs`,
      description:
        "REST API publik gratis untuk mengambil data provinsi, kota/kabupaten, kecamatan, dan desa/kelurahan Indonesia dalam format JSON.",
      provider: {
        "@type": "Person",
        name: "Rahmat Wahyudi",
        url: "https://rahmatw.my.id",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "Dataset",
      "@id": `${baseUrl}/#dataset`,
      name: "Dataset Wilayah Administratif Indonesia (38 Provinsi)",
      description:
        "Dataset terstruktur wilayah administratif Indonesia meliputi 38 provinsi, 514 kota/kabupaten, 7.285 kecamatan, dan 83.762 desa/kelurahan berdasarkan Kepmendagri terbaru.",
      url: baseUrl,
      license: "https://opensource.org/licenses/MIT",
      inLanguage: "id-ID",
      spatialCoverage: {
        "@type": "Place",
        name: "Indonesia",
      },
      distribution: [
        {
          "@type": "DataDownload",
          encodingFormat: "application/json",
          contentUrl: `${baseUrl}/api/provinces`,
        },
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <ScrollToTop />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
