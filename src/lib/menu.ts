// Full menu — transcribed from Grandma's Kitchen printed menu.
// Prices are in thousands of VND (e.g. price 185 => 185.000₫).

export type Dish = {
  name: string;
  nameVi: string;
  price: number;
  priceAlt?: { label: string; price: number }; // e.g. vegetarian variant
  image?: string; // path under /public for signature dishes
  tags?: string[];
};

export type MenuCategory = {
  id: string;
  title: string;
  titleVi: string;
  blurb: string;
  groups: { heading?: string; dishes: Dish[] }[];
};

export const menu: MenuCategory[] = [
  {
    id: "french",
    title: "À la Française",
    titleVi: "Món Pháp",
    blurb:
      "Classic French plates, cooked with island-fresh produce — the elegant half of our kitchen.",
    groups: [
      {
        heading: "Salads & Starters",
        dishes: [
          { name: "Salmon Salad", nameVi: "Sà lách cá hồi", price: 185 },
          { name: "Mozzarella Salad", nameVi: "Sà lách phomai Mozzarella", price: 205 },
          {
            name: "Beef Carpaccio",
            nameVi: "Bò tái truyền thống kiểu Pháp",
            price: 195,
          },
        ],
      },
      {
        heading: "From the Grill & Oven",
        dishes: [
          { name: "Duck Confit", nameVi: "Đùi vịt dút lò", price: 235 },
          { name: "Duck Breast, Pepper Sauce", nameVi: "Ức vịt sốt tiêu", price: 235 },
          { name: "Lamb Shank", nameVi: "Đùi cừu dút lò", price: 385 },
          { name: "Lamb Chop", nameVi: "Sườn cừu nướng chảo", price: 365 },
          { name: "Entrecôte", nameVi: "Bò bít tết nướng áp chảo", price: 365 },
          {
            name: "Homemade Tagliatelle",
            nameVi: "Mì tươi nhà làm — thịt nguội, cá hồi hoặc hải sản",
            price: 235,
            tags: ["with parma ham, salmon or seafood"],
          },
        ],
      },
    ],
  },
  {
    id: "vietnamese",
    title: "Vietnamese Table",
    titleVi: "Món Việt",
    blurb:
      "Grandma's own recipes — homemade rolls, clay-pot braises, noodles and Phu Quoc seafood.",
    groups: [
      {
        heading: "Rolls & Small Bites",
        dishes: [
          {
            name: "Fresh Spring Rolls",
            nameVi: "Gỏi cuốn",
            price: 115,
            image: "/images/dishes/fresh-spring-rolls.jpg",
          },
          {
            name: "Fried Spring Rolls",
            nameVi: "Chả giò",
            price: 95,
            image: "/images/dishes/fried-spring-rolls.jpg",
          },
          {
            name: "Fried Spring Rolls with Rice Noodle Salad",
            nameVi: "Bún chả giò",
            price: 95,
            image: "/images/dishes/bun-cha-gio.jpg",
          },
          {
            name: "Fried Wontons with Meat & Shrimp",
            nameVi: "Hoành thánh chiên",
            price: 95,
            image: "/images/dishes/fried-wontons.jpg",
          },
          {
            name: "Rice-Paper Wraps, Meat or Fish",
            nameVi: "Thịt cuốn bánh tráng hoặc cá",
            price: 165,
            image: "/images/dishes/rice-paper-rolls.jpg",
          },
        ],
      },
      {
        heading: "Cakes & Pancakes",
        dishes: [
          {
            name: "Vietnamese Pancakes, Shrimp & Pork",
            nameVi: "Bánh xèo tôm thịt",
            price: 125,
            priceAlt: { label: "Vegetarian", price: 95 },
          },
          {
            name: "Rice Coconut Cake with Shrimp",
            nameVi: "Bánh khọt tôm",
            price: 105,
            priceAlt: { label: "Vegetarian", price: 85 },
          },
          {
            name: "Steamed Rice Cake with Shrimp",
            nameVi: "Bánh bèo nhân tôm",
            price: 105,
          },
          {
            name: "Steamed Rice-Paper Roll with Meat",
            nameVi: "Bánh cuốn",
            price: 125,
          },
          {
            name: "Aloe Vera Salad, Shrimp & Meat",
            nameVi: "Gỏi nha đam tôm thịt",
            price: 125,
          },
        ],
      },
      {
        heading: "Mains & Seafood",
        dishes: [
          {
            name: "Sugarcane Grilled Chicken",
            nameVi: "Gà nướng mía",
            price: 165,
            image: "/images/dishes/grilled-chicken-bowl.jpg",
          },
          {
            name: "Braised Pork with Eggs",
            nameVi: "Thịt heo kho trứng",
            price: 165,
            image: "/images/dishes/clay-pot-tofu.jpg",
            tags: ["Vietnamese tradition"],
          },
          {
            name: "Fried Fish, Ginger & Phu Quoc Fish Sauce",
            nameVi: "Cá chiên mắm gừng Phú Quốc",
            price: 165,
          },
          { name: "Chicken Curry", nameVi: "Cà ri gà", price: 155 },
          { name: "Crispy Fried Squid", nameVi: "Mực chiên giòn", price: 105 },
          { name: "Crispy Fried Shrimp", nameVi: "Tôm chiên giòn", price: 105 },
        ],
      },
      {
        heading: "Noodles & Soup",
        dishes: [
          {
            name: "Sautéed Noodles — Chicken, Shrimp, Pork or Beef",
            nameVi: "Mì xào gà / tôm / heo / bò",
            price: 165,
            priceAlt: { label: "Vegetarian", price: 125 },
            image: "/images/dishes/beef-stir-fry.jpg",
          },
          {
            name: "Crispy Fried Noodles — Chicken, Pork, Beef or Shrimp",
            nameVi: "Mì xào giòn gà / heo / bò / tôm",
            price: 165,
            priceAlt: { label: "Vegetarian", price: 125 },
            image: "/images/dishes/chicken-stir-fry.jpg",
          },
          {
            name: "Braised Beef with Egg Noodles",
            nameVi: "Mì bò kho",
            price: 165,
            tags: ["Vietnamese tradition"],
          },
          {
            name: "Traditional Beef Noodle Soup",
            nameVi: "Phở bò",
            price: 95,
          },
        ],
      },
    ],
  },
  {
    id: "vegetarian",
    title: "Vegetarian",
    titleVi: "Món Chay",
    blurb:
      "Light, garden-fresh plates — tofu, mushrooms and island greens, all made to order.",
    groups: [
      {
        dishes: [
          {
            name: "Tofu Cooked with Mushrooms",
            nameVi: "Đậu hủ nấu nấm",
            price: 95,
            image: "/images/dishes/clay-pot-tofu.jpg",
          },
          { name: "Stir-Fried Tofu with Mushrooms", nameVi: "Nấm xào đậu hủ", price: 95 },
          { name: "Fried Tofu with Lemongrass", nameVi: "Đậu hủ chiên sả", price: 85 },
          {
            name: "Sautéed Morning Glory, Garlic",
            nameVi: "Rau muống xào tỏi",
            price: 85,
            image: "/images/dishes/bok-choy-pork.jpg",
          },
          { name: "Egg & Bitter Melon Stir-Fry", nameVi: "Khổ qua xào trứng", price: 95 },
          { name: "Mixed Stir-Fried Vegetables", nameVi: "Rau củ xào thập cẩm", price: 85 },
          { name: "Egg Fried Rice", nameVi: "Cơm chiên trứng", price: 75 },
          { name: "Steamed Rice", nameVi: "Cơm trắng", price: 25 },
        ],
      },
    ],
  },
];

// Signature dishes shown in the "Specialties" carousel/grid above the full menu.
export const signatures: Dish[] = [
  {
    name: "Fresh Spring Rolls",
    nameVi: "Gỏi cuốn",
    price: 115,
    image: "/images/dishes/fresh-spring-rolls.jpg",
  },
  {
    name: "Sugarcane Grilled Chicken",
    nameVi: "Gà nướng mía",
    price: 165,
    image: "/images/dishes/grilled-chicken-bowl.jpg",
  },
  {
    name: "Fried Wontons",
    nameVi: "Hoành thánh chiên",
    price: 95,
    image: "/images/dishes/fried-wontons.jpg",
  },
  {
    name: "Rice-Paper Wraps",
    nameVi: "Thịt cuốn bánh tráng",
    price: 165,
    image: "/images/dishes/rice-paper-rolls.jpg",
  },
  {
    name: "Sautéed Noodles",
    nameVi: "Mì xào bò",
    price: 165,
    image: "/images/dishes/beef-stir-fry.jpg",
  },
  {
    name: "Braised Pork & Eggs",
    nameVi: "Thịt heo kho trứng",
    price: 165,
    image: "/images/dishes/clay-pot-tofu.jpg",
  },
];

export function formatPrice(price: number): string {
  return `${price}.000₫`;
}
