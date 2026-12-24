import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectOverview from "@/components/ProjectOverview";
import ProjectAmenities from "@/components/ProjectAmenities";
import ProjectPrice from "@/components/ProjectPrice";
import FloorPlans from "@/components/FloorPlans";
import Location from "@/components/Location";
import ProjectGallery from "@/components/ProjectGallery";
import Faq from "@/components/Faq";
import { FAQS } from "@/components/i18n";
import { LangProvider } from "@/components/Lang";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ApartmentComplex",
      name: "RG Orchids Gardenia",
      description:
        "Luxury 3 BHK apartments of 1,860 to 2,900 sq ft opposite Manyata Tech Park, Nagawara, North Bangalore. 132 homes across 3 towers on 2.7 acres.",
      numberOfAccommodationUnits: 132,
      telephone: "+91 96111 40943",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Opposite Manyata Tech Park, Nagawara",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      amenityFeature: ["Clubhouse", "Swimming pool", "Gym", "Theatre", "Centralized AC", "Home automation"].map((n) => ({
        "@type": "LocationFeatureSpecification",
        name: n,
        value: true,
      })),
    },
    {
      "@type": "Organization",
      name: "RG Unique Structures Pvt. Ltd.",
      url: "https://rgstructures.in/",
      telephone: "+91 96111 40943",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <LangProvider>
      <Header />
      <main>
        <Hero />
        <ProjectOverview />
        <ProjectAmenities />
         <ProjectPrice />
        <FloorPlans />
        <Location />
        <ProjectGallery />
        <Faq />


      
      </main>
      </LangProvider>
    </>
  );
}