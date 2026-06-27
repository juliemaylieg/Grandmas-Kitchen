import type { Metadata } from "next";
import SoapHouseContent from "@/components/SoapHouseContent";

export const metadata: Metadata = {
  title: "Grandma's Soap House · Handmade Soaps & Vietnamese Crafts · Phú Quốc",
  description:
    "Grandma's Soap House — handmade natural soaps and authentic Vietnamese souvenirs, right across the lane from Grandma's Kitchen in Dương Đông, Phú Quốc.",
  openGraph: {
    title: "Grandma's Soap House · Phú Quốc",
    description:
      "Handmade natural soaps and Vietnamese crafts, across from Grandma's Kitchen.",
    images: [{ url: "/images/gallery/window.jpg" }],
  },
};

export default function SoapHouse() {
  return <SoapHouseContent />;
}
