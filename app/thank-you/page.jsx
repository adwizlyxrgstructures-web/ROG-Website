import Header from "@/components/Header";
import ThankYou from "@/components/ThankYou";
import { LangProvider } from "@/components/Lang";

// Shown after the enquiry form is sent. Kept out of search results; use this URL as the
// "lead" conversion page in Meta / Google Ads.
export const metadata = {
  title: "Thank you | RG Orchids Gardenia",
  description: "Your enquiry for RG Orchids Gardenia has been received. Our team will call you shortly.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <LangProvider>
      <Header homeHref="/" />
      <ThankYou />
    </LangProvider>
  );
}
