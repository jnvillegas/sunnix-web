import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sunnixsoft.com"),
  title: {
    default: "Sunnix Software | ERP, Facturación ARCA e Integraciones para Empresas",
    template: "%s | Sunnix Software",
  },
  description:
    "Gestioná tu empresa con tecnología que conecta todo. ERP, Tesorería, Facturación Electrónica homologada por ARCA, RRHH, BI, IA y desarrollo web a medida en Argentina y España.",
  keywords: [
    "ERP Argentina",
    "Software de gestión Tucumán",
    "Facturación electrónica ARCA AFIP",
    "Tesorería empresarial",
    "Integración API Banco Santander",
    "RRHH relojes Hikvision",
    "Sunnix Software",
  ],
  authors: [{ name: "Sunnix Software", url: "https://sunnixsoft.com" }],
  creator: "Sunnix Software",
  publisher: "Sunnix Software",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://sunnixsoft.com",
    siteName: "Sunnix Software",
    title: "Sunnix Software | ERP, Facturación ARCA e Integraciones para Empresas",
    description:
      "Sistemas de gestión ERP, tesorería, facturación electrónica ARCA, integraciones vía API y desarrollo web a medida desde Tucumán para Argentina y España.",
    images: [
      {
        url: "/images/about/about-team-1.jpg",
        width: 1200,
        height: 900,
        alt: "Equipo de ingeniería de Sunnix Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunnix Software | ERP, Facturación ARCA e Integraciones",
    description:
      "Software de gestión modular, facturación ARCA e integraciones vía API para empresas en Argentina y España.",
    images: ["/images/about/about-team-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sunnixsoft.com/#organization",
      name: "Sunnix Software",
      url: "https://sunnixsoft.com",
      logo: "https://sunnixsoft.com/images/logo_sunnix.png",
      email: "hola@sunnixsoft.com",
      telephone: "+54-381-304-5007",
      address: {
        "@type": "PostalAddress",
        addressLocality: "San Miguel de Tucumán",
        addressRegion: "Tucumán",
        addressCountry: "AR",
      },
      areaServed: ["AR", "ES"],
      sameAs: ["https://www.instagram.com/sunnixsoft/"],
    },
    {
      "@type": "WebSite",
      "@id": "https://sunnixsoft.com/#website",
      url: "https://sunnixsoft.com",
      name: "Sunnix Software",
      inLanguage: "es-AR",
      publisher: { "@id": "https://sunnixsoft.com/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#1E7B75] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
