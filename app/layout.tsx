import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/(Navbar)/Navbar";
import { WhatsAppButton } from "@/components/(Homepage)/WhatsappButton";
import MobileBottomBar from "@/components/(Homepage)/MobileBottomBar";
import Footer from "@/components/(Homepage)/Footer";
import Script from "next/script";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.schari.in"),

  title: {
    default:
      "Saharanpur Charitable Hospital | 24/7 Multi-Specialty Hospital in Saharanpur",
    template: "%s | Saharanpur Charitable Hospital",
  },

  description:
    "Saharanpur Charitable Hospital (SCHARI) is a 24/7 multi-specialty hospital in Saharanpur providing expert care in Orthopedics, Gynecology, Urology, Pediatrics, General Medicine & Surgery.",

keywords: [
    
    "Saharanpur Charitable Hospital",
    "SCHARI Saharanpur",
    "best hospital in Saharanpur",
    "top hospital in Saharanpur",
    "multi specialty hospital in Saharanpur",
    "24/7 emergency hospital Saharanpur",
    "charitable hospital Saharanpur",
    "icu hospital in Saharanpur",

    
    "best orthopedic hospital in Saharanpur",
    "orthopedic surgeon in Saharanpur",
    "bone and joint specialist Saharanpur",
    "fracture treatment in Saharanpur",
    "knee replacement hospital Saharanpur",
    "hip replacement surgeon Saharanpur",
    "trauma and accident care Saharanpur",
    "spine specialist Saharanpur",

    
    "general physician in Saharanpur",
    "best doctor in Saharanpur for fever",
    "internal medicine specialist Saharanpur",
    "diabetes treatment hospital Saharanpur",
    "hypertension doctor Saharanpur",
    "viral fever treatment Saharanpur",
    "full body health checkup Saharanpur",

  
    "best pediatrician in Saharanpur",
    "child specialist doctor in Saharanpur",
    "pediatric hospital Saharanpur",
    "newborn care specialist Saharanpur",
    "child vaccination center Saharanpur",
    "pediatric emergency Saharanpur",

    
    "best gynecologist in Saharanpur",
    "maternity hospital in Saharanpur",
    "normal delivery doctor Saharanpur",
    "pregnancy care hospital Saharanpur",
// https://surfer.ai/blog/how-to-rank-in-chatgpt/
    
    "urologist in Saharanpur",
    "kidney stone treatment Saharanpur",
    "laparoscopic surgeon Saharanpur",
    "general surgeon in Saharanpur"
  ],

  applicationName: "Saharanpur Charitable Hospital",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.schari.in",
    siteName: "Saharanpur Charitable Hospital",
    title:
      "Saharanpur Charitable Hospital | 24/7 Multi-Specialty Healthcare",
    description:
      "Looking for quality healthcare in Saharanpur? Explore Orthopedics, Gynecology, Urology, Pediatrics and emergency care at Saharanpur Charitable Hospital. Open 24/7.",
    images: [
      {
        url: "/og-image.jpg", // Make sure to place a 1200x630px image in your public folder
        width: 1200,
        height: 630,
        alt: "Saharanpur Charitable Hospital Building and Care",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Saharanpur Charitable Hospital | SCHARI",
    description:
      "24/7 Multi-Specialty Hospital in Saharanpur, providing comprehensive healthcare across multiple specialties.",
    images: ["/og-image.jpg"],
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
    google: "h-v60cdLG4mQAWBiNDuNNnOXDYgI-ITfsrYcET0AKf4",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        {/* Optional: Add LocalBusiness Schema JSON-LD here for high-impact local SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalOrganization",
              "name": "Saharanpur Charitable Hospital",
              "url": "https://www.schari.in",
              "logo": "https://www.schari.in/logo.png",
              "image": "https://www.schari.in/og-image.jpg",
              "telephone": "+91-XXXXXXXXXX", // Add hospital contact number
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Saharanpur",
                "addressRegion": "Uttar Pradesh",
                "addressCountry": "IN"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              }
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans text-text-dark bg-bg-light">





          <Script id="google-translate-init" strategy="afterInteractive">
          {`
            function googleTranslateElementInit() {
              new google.translate.TranslateElement({
                pageLanguage: 'en',
                includedLanguages: 'en,hi',
                layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
                autoDisplay: false
              }, 'google_translate_element');
            }
          `}
        </Script>
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />











        <Navbar />
        <WhatsAppButton />
        <main className="flex-grow">{children}</main>
        <MobileBottomBar />
        <Footer />
      </body>
    </html>
  );
}