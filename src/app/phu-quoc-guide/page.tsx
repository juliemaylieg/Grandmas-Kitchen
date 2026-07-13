import type { Metadata } from "next";
import PhuQuocGuideContent from "@/components/PhuQuocGuideContent";

export const metadata: Metadata = {
  title: "Phú Quốc Guide · Curated by Locals · Grandma's Kitchen",
  description:
    "Weather, transport, sea days and good tables — everything a traveller needs on Phú Quốc, curated by the family behind Grandma's Kitchen.",
  openGraph: {
    title: "Your Phú Quốc, curated by locals",
    description:
      "The island guide by Grandma's Kitchen — transport, boat trips, food and traveller essentials.",
    images: [{ url: "/images/hero/hero-lanterns.jpg" }],
  },
};

export default function PhuQuocGuide() {
  return <PhuQuocGuideContent />;
}
