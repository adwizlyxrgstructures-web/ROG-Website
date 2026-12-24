import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/figtree";
import "@fontsource-variable/noto-sans-kannada";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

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
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}