import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/figtree";
import "@fontsource-variable/noto-sans-kannada";
import "./globals.css";
import Script from "next/script";

// Public address used for canonical and share-image URLs. Order: NEXT_PUBLIC_SITE_URL (set this when a
// custom domain is added), then the production domain Vercel provides at build time, then local dev.
// The public address of the site (rggardenia.com redirects to www). NEXT_PUBLIC_SITE_URL in Vercel overrides it.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rggardenia.com";
// Google Tag Manager container. NEXT_PUBLIC_GTM_ID in Vercel overrides it; otherwise the RG Structures container is used.
const DEFAULT_GTM_ID = "GTM-TQBHQLLL";
const GTM_ID = /^GTM-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GTM_ID || "") ? process.env.NEXT_PUBLIC_GTM_ID : DEFAULT_GTM_ID;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "RG Orchids Gardenia | Luxury 3 BHK Apartments Opposite Manyata Tech Park, Nagawara",
  description:
    "RG Orchids Gardenia by RG Unique Structures: luxury 3 BHK apartments of 1,860 to 2,900 sq ft opposite Manyata Tech Park, Nagawara, North Bangalore. Only 132 homes, 4 per floor, more open space. From ₹2.79 Cr. Book a site visit.",
  keywords: [
    "RG Orchids Gardenia",
    "RG Unique Structures",
    "3 BHK apartments opposite Manyata Tech Park",
    "luxury 3 BHK Nagawara",
    "3 BHK flats North Bangalore",
    "apartments near Manyata Tech Park",
    "luxury apartments Hebbal Thanisandra",
    "Villomes",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "RG Orchids Gardenia",
    title: "RG Orchids Gardenia | Villa-Sized 3 BHK Homes Opposite Manyata Tech Park",
    description: "Luxury 3 BHK apartments, 1,860 to 2,900 sq ft, in Nagawara, North Bangalore. Only 132 homes. From ₹2.79 Cr.",
    images: [{ url: "/images/overview.webp", width: 1600, height: 796, alt: "RG Orchids Gardenia tower" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#8a3a74" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body suppressHydrationWarning>
        {GTM_ID && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
          </noscript>
        )}
        {children}
        {GTM_ID && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </body>
    </html>
  );
}