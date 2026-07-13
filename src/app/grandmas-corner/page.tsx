import type { Metadata } from "next";
import GrandmasCornerContent from "@/components/GrandmasCornerContent";

export const metadata: Metadata = {
  title: "Grandma's Corner · Café & Homemade Desserts · Phú Quốc",
  description:
    "Grandma's Corner — a little lantern-lit café beside Grandma's Kitchen in Dương Đông, Phú Quốc. Slow-dripped Vietnamese coffee and homemade desserts, all day.",
  openGraph: {
    title: "Grandma's Corner · Phú Quốc",
    description:
      "Vietnamese coffee and homemade desserts under the lanterns, right beside Grandma's Kitchen.",
    images: [{ url: "/images/gallery/dining-yellow.jpg" }],
  },
};

export default function GrandmasCorner() {
  return <GrandmasCornerContent />;
}
