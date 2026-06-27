import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Story from "@/components/Story";
import Specialties from "@/components/Specialties";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Visit from "@/components/Visit";
import FAQ from "@/components/FAQ";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import { faqs } from "@/lib/faq";

// Structured data for rich search results.
function JsonLd() {
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name,
    alternateName: site.nameVi,
    servesCuisine: ["Vietnamese", "French", "Fusion"],
    priceRange: "$$",
    image: "https://www.grandmaskitchenphuquoc.com/images/hero/hero-lanterns.jpg",
    "@id": "https://www.grandmaskitchenphuquoc.com",
    url: "https://www.grandmaskitchenphuquoc.com",
    telephone: site.phones[1].tel,
    email: site.email,
    foundingDate: String(site.since),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: "Dương Đông, Phú Quốc",
      addressRegion: "An Giang",
      addressCountry: "VN",
    },
    sameAs: [site.instagram.url],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: "11:00", closes: "15:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: "17:00", closes: "22:00" },
    ],
  };
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q.en,
      acceptedAnswer: { "@type": "Answer", text: f.a.en },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />
    </>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Story />
        <Specialties />
        <Menu />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Visit />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
