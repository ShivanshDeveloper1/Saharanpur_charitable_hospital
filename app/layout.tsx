import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/(Navbar)/Navbar";
import { WhatsAppButton } from "@/components/(Homepage)/WhatsappButton";
import MobileBottomBar from "@/components/(Homepage)/MobileBottomBar";
import Footer from "@/components/(Homepage)/Footer";
import Script from "next/script";
import AdSenseScript from "@/components/AdSenseScript";
import PhoneClickTracker from "@/components/analytics/PhoneClickTracker";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "Saharanpur Charitable Hospital | 24/7 Multi-Specialty Hospital in Saharanpur",
    template: "%s | Saharanpur Charitable Hospital",
  },

  description:
    "Saharanpur Charitable Hospital (SCHARI) is a 24/7 multi-specialty hospital in Saharanpur providing expert care in Orthopedics, Gynaecology, Pediatrics, General Medicine & Surgery.",

  keywords: [
    "Saharanpur Charitable Hospital",
    "SCHARI Saharanpur",
    "Hospital in Saharanpur",
    "Multi specialty hospital in Saharanpur",
    "24/7 hospital in Saharanpur",
    "Charitable hospital Saharanpur",
    "Healthcare in Saharanpur",
  ],

  applicationName: "Saharanpur Charitable Hospital",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Saharanpur Charitable Hospital",
    title:
      "Saharanpur Charitable Hospital | 24/7 Multi-Specialty Healthcare",
    description:
      "Looking for quality healthcare in Saharanpur? Explore Orthopedics, Gynaecology,  Pediatrics and emergency care at Saharanpur Charitable Hospital. Open 24/7.",
    images: [
      {
        url: "/og-image.jpg",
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
        {/* Google Tag Manager - Head Script */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-P4TBDJ97');
            `,
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalOrganization",
              "name": "Saharanpur Charitable Hospital and Research Institute",
              "alternateName": ["Saharanpur Charitable Hospital", "SCHARI"],
              "url": SITE_URL,
              "logo": `${SITE_URL}/saharanpur_charitable_logo.jpg`,
              "image": `${SITE_URL}/hospital_assets/charitable_hospital_saharanpur.avif`,
              "telephone": "+918928872030",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh",
                "addressLocality": "Saharanpur",
                "addressRegion": "Uttar Pradesh",
                "postalCode": "247001",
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
        {/* Google Tag Manager (noscript) - Body Fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P4TBDJ97"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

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
        <PhoneClickTracker />
        <WhatsAppButton />
        <main className="flex-grow">{children}</main>
        <MobileBottomBar />
        <Footer />
        <AdSenseScript />
      </body>
    </html>
  );
}