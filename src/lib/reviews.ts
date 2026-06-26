// Guest testimonials — real quotes from the restaurant's public TripAdvisor
// page (tripadvisor.com, "Grandma's Kitchen", Dương Đông, Phú Quốc).
// Source: https://www.tripadvisor.com/Restaurant_Review-g1184679-d32909124-Reviews-Grandma_s_Kitchen-Duong_Dong_Phu_Quoc_Island_Kien_Giang_Province.html

export type Review = {
  quote: string;
  name: string;
  origin: string;
  source: "Google" | "TripAdvisor";
  date: string;
};

export const reviews: Review[] = [
  {
    quote:
      "Excellent menu with selection of different styles, cuisines and quantities to suit every hunger! A plate of butterfly prawns accompanied by a great variety of mixed vegetables made the perfect main course for me, whilst my friend declared the mozzarella cheese salad as good as she'd tasted.",
    name: "Janet R.",
    origin: "London, UK",
    source: "TripAdvisor",
    date: "January 2026",
  },
  {
    quote:
      "Amazing food with specials everyday. Kind and attentive service. We went 5 times during our 14 days at Phu Quoc. This is a place you don't wanna miss!",
    name: "Jesper Nielsen",
    origin: "Norway",
    source: "TripAdvisor",
    date: "November 2025",
  },
  {
    quote:
      "Simply the best food we have had on Phu Quoc and will return as much as possible. This is authentic, this is flavoursome — menu is typically what you want from a Vietnamese kitchen, cooked properly!",
    name: "Greg S.",
    origin: "Florida, USA",
    source: "TripAdvisor",
    date: "January 2026",
  },
  {
    quote:
      "Great meal, tasty, with good service. We had coconut rice cakes with shrimp, Vietnamese pancakes and the steamed rice paper rolls with meat.",
    name: "fisunflower",
    origin: "United Kingdom",
    source: "TripAdvisor",
    date: "December 2025",
  },
  {
    quote:
      "The entrecôte was excellent, the fries crispy and the vegetables crisp and super seasoned. The pepper sauce was also awesome. The king prawns with lemongrass were also top!",
    name: "Laurent H.",
    origin: "Switzerland",
    source: "TripAdvisor",
    date: "February 2026",
  },
  {
    quote:
      "We went to Grandma's Kitchen in Phu Quoc twice. All 4 meals were so healthy and delicious. In addition to the menu there were many healthy options on the specials board.",
    name: "Travis",
    origin: "Australia",
    source: "TripAdvisor",
    date: "August 2025",
  },
];
