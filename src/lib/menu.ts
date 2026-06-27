// Full menu — transcribed from Grandma's Kitchen printed menu.
// Prices are in thousands of VND (e.g. price 185 => 185.000₫).
//
// Every display string is a Loc ({ en, fr, vi }). The Vietnamese values keep
// the authentic dish names from the printed menu.

import type { Lang, Loc } from "./i18n/config";

export type Dish = {
  name: Loc;
  price: number;
  priceAlt?: { label: Loc; price: number }; // e.g. vegetarian variant
  image?: string; // path under /public for signature dishes
  tags?: Loc[];
};

export type MenuCategory = {
  id: string;
  title: Loc;
  blurb: Loc;
  groups: { heading?: Loc; dishes: Dish[] }[];
};

// The decorative italic accent shown beside a dish/category name: the
// Vietnamese name everywhere except on the Vietnamese site, where the English
// name plays that role instead.
export function accent(name: Loc, lang: Lang): string {
  return lang === "vi" ? name.en : name.vi;
}

const VEG: Loc = { en: "Vegetarian", fr: "Végétarien", vi: "Chay" };
const TRADITION: Loc = {
  en: "Vietnamese tradition",
  fr: "Tradition vietnamienne",
  vi: "Truyền thống Việt",
};

export const menu: MenuCategory[] = [
  {
    id: "french",
    title: { en: "À la Française", fr: "À la française", vi: "Món Pháp" },
    blurb: {
      en: "Classic French plates, cooked with island-fresh produce — the elegant half of our kitchen.",
      fr: "Des plats français classiques, cuisinés avec des produits frais de l'île — la moitié élégante de notre cuisine.",
      vi: "Những món Pháp cổ điển, chế biến từ nguyên liệu tươi của đảo — nửa thanh lịch trong gian bếp của chúng tôi.",
    },
    groups: [
      {
        heading: {
          en: "Salads & Starters",
          fr: "Salades & entrées",
          vi: "Salad & khai vị",
        },
        dishes: [
          {
            name: { en: "Salmon Salad", fr: "Salade de saumon", vi: "Sà lách cá hồi" },
            price: 185,
          },
          {
            name: {
              en: "Mozzarella Salad",
              fr: "Salade mozzarella",
              vi: "Sà lách phomai Mozzarella",
            },
            price: 205,
          },
          {
            name: {
              en: "Beef Carpaccio",
              fr: "Carpaccio de bœuf",
              vi: "Bò tái truyền thống kiểu Pháp",
            },
            price: 195,
          },
        ],
      },
      {
        heading: {
          en: "From the Grill & Oven",
          fr: "Du grill & du four",
          vi: "Từ lò nướng",
        },
        dishes: [
          {
            name: { en: "Duck Confit", fr: "Confit de canard", vi: "Đùi vịt dút lò" },
            price: 235,
          },
          {
            name: {
              en: "Duck Breast, Pepper Sauce",
              fr: "Magret de canard, sauce poivre",
              vi: "Ức vịt sốt tiêu",
            },
            price: 235,
          },
          {
            name: { en: "Lamb Shank", fr: "Souris d'agneau", vi: "Đùi cừu dút lò" },
            price: 385,
          },
          {
            name: { en: "Lamb Chop", fr: "Côtelettes d'agneau", vi: "Sườn cừu nướng chảo" },
            price: 365,
          },
          {
            name: { en: "Entrecôte", fr: "Entrecôte", vi: "Bò bít tết nướng áp chảo" },
            price: 365,
          },
          {
            name: {
              en: "Homemade Tagliatelle",
              fr: "Tagliatelles maison",
              vi: "Mì tươi nhà làm — thịt nguội, cá hồi hoặc hải sản",
            },
            price: 235,
            tags: [
              {
                en: "with parma ham, salmon or seafood",
                fr: "au jambon de Parme, saumon ou fruits de mer",
                vi: "với thịt nguội, cá hồi hoặc hải sản",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "vietnamese",
    title: { en: "Vietnamese Table", fr: "Table vietnamienne", vi: "Món Việt" },
    blurb: {
      en: "Grandma's own recipes — homemade rolls, clay-pot braises, noodles and Phu Quoc seafood.",
      fr: "Les recettes de grand-mère — rouleaux faits maison, plats mijotés en marmite, nouilles et fruits de mer de Phú Quốc.",
      vi: "Công thức của bà — gỏi cuốn nhà làm, món kho nồi đất, mì và hải sản Phú Quốc.",
    },
    groups: [
      {
        heading: {
          en: "Rolls & Small Bites",
          fr: "Rouleaux & petites bouchées",
          vi: "Cuốn & món nhỏ",
        },
        dishes: [
          {
            name: { en: "Fresh Spring Rolls", fr: "Rouleaux de printemps frais", vi: "Gỏi cuốn" },
            price: 115,
            image: "/images/dishes/fresh-spring-rolls.jpg",
          },
          {
            name: { en: "Fried Spring Rolls", fr: "Nems frits", vi: "Chả giò" },
            price: 95,
            image: "/images/dishes/fried-spring-rolls.jpg",
          },
          {
            name: {
              en: "Fried Spring Rolls with Rice Noodle Salad",
              fr: "Nems frits, salade de vermicelles",
              vi: "Bún chả giò",
            },
            price: 95,
            image: "/images/dishes/bun-cha-gio.jpg",
          },
          {
            name: {
              en: "Fried Wontons with Meat & Shrimp",
              fr: "Wontons frits, porc & crevettes",
              vi: "Hoành thánh chiên",
            },
            price: 95,
            image: "/images/dishes/fried-wontons.jpg",
          },
          {
            name: {
              en: "Rice-Paper Wraps, Meat or Fish",
              fr: "Rouleaux de papier de riz, viande ou poisson",
              vi: "Thịt cuốn bánh tráng hoặc cá",
            },
            price: 165,
            image: "/images/dishes/rice-paper-rolls.jpg",
          },
        ],
      },
      {
        heading: {
          en: "Cakes & Pancakes",
          fr: "Galettes & crêpes",
          vi: "Bánh các loại",
        },
        dishes: [
          {
            name: {
              en: "Vietnamese Pancakes, Shrimp & Pork",
              fr: "Crêpes vietnamiennes, crevettes & porc",
              vi: "Bánh xèo tôm thịt",
            },
            price: 125,
            priceAlt: { label: VEG, price: 95 },
          },
          {
            name: {
              en: "Rice Coconut Cake with Shrimp",
              fr: "Galettes de riz coco aux crevettes",
              vi: "Bánh khọt tôm",
            },
            price: 105,
            priceAlt: { label: VEG, price: 85 },
          },
          {
            name: {
              en: "Steamed Rice Cake with Shrimp",
              fr: "Galettes de riz vapeur aux crevettes",
              vi: "Bánh bèo nhân tôm",
            },
            price: 105,
          },
          {
            name: {
              en: "Steamed Rice-Paper Roll with Meat",
              fr: "Raviolis de riz vapeur à la viande",
              vi: "Bánh cuốn",
            },
            price: 125,
          },
          {
            name: {
              en: "Aloe Vera Salad, Shrimp & Meat",
              fr: "Salade d'aloe vera, crevettes & porc",
              vi: "Gỏi nha đam tôm thịt",
            },
            price: 125,
          },
        ],
      },
      {
        heading: {
          en: "Mains & Seafood",
          fr: "Plats & fruits de mer",
          vi: "Món chính & hải sản",
        },
        dishes: [
          {
            name: {
              en: "Sugarcane Grilled Chicken",
              fr: "Poulet grillé à la canne à sucre",
              vi: "Gà nướng mía",
            },
            price: 165,
            image: "/images/dishes/grilled-chicken-bowl.jpg",
          },
          {
            name: {
              en: "Braised Pork with Eggs",
              fr: "Porc caramélisé aux œufs",
              vi: "Thịt heo kho trứng",
            },
            price: 165,
            image: "/images/dishes/clay-pot-tofu.jpg",
            tags: [TRADITION],
          },
          {
            name: {
              en: "Fried Fish, Ginger & Phu Quoc Fish Sauce",
              fr: "Poisson frit, gingembre & nước mắm de Phú Quốc",
              vi: "Cá chiên mắm gừng Phú Quốc",
            },
            price: 165,
          },
          {
            name: { en: "Chicken Curry", fr: "Curry de poulet", vi: "Cà ri gà" },
            price: 155,
          },
          {
            name: { en: "Crispy Fried Squid", fr: "Calmars frits croustillants", vi: "Mực chiên giòn" },
            price: 105,
          },
          {
            name: { en: "Crispy Fried Shrimp", fr: "Crevettes frites croustillantes", vi: "Tôm chiên giòn" },
            price: 105,
          },
        ],
      },
      {
        heading: { en: "Noodles & Soup", fr: "Nouilles & soupes", vi: "Mì & súp" },
        dishes: [
          {
            name: {
              en: "Sautéed Noodles — Chicken, Shrimp, Pork or Beef",
              fr: "Nouilles sautées — poulet, crevettes, porc ou bœuf",
              vi: "Mì xào gà / tôm / heo / bò",
            },
            price: 165,
            priceAlt: { label: VEG, price: 125 },
            image: "/images/dishes/beef-stir-fry.jpg",
          },
          {
            name: {
              en: "Crispy Fried Noodles — Chicken, Pork, Beef or Shrimp",
              fr: "Nouilles croustillantes — poulet, porc, bœuf ou crevettes",
              vi: "Mì xào giòn gà / heo / bò / tôm",
            },
            price: 165,
            priceAlt: { label: VEG, price: 125 },
            image: "/images/dishes/chicken-stir-fry.jpg",
          },
          {
            name: {
              en: "Braised Beef with Egg Noodles",
              fr: "Bœuf mijoté, nouilles aux œufs",
              vi: "Mì bò kho",
            },
            price: 165,
            tags: [TRADITION],
          },
          {
            name: {
              en: "Traditional Beef Noodle Soup",
              fr: "Phở bœuf traditionnel",
              vi: "Phở bò",
            },
            price: 95,
          },
        ],
      },
    ],
  },
  {
    id: "vegetarian",
    title: { en: "Vegetarian", fr: "Végétarien", vi: "Món Chay" },
    blurb: {
      en: "Light, garden-fresh plates — tofu, mushrooms and island greens, all made to order.",
      fr: "Des assiettes légères et fraîches du jardin — tofu, champignons et légumes de l'île, tout préparé à la commande.",
      vi: "Những món thanh nhẹ, tươi từ vườn — đậu hủ, nấm và rau của đảo, tất cả làm theo yêu cầu.",
    },
    groups: [
      {
        dishes: [
          {
            name: {
              en: "Tofu Cooked with Mushrooms",
              fr: "Tofu aux champignons",
              vi: "Đậu hủ nấu nấm",
            },
            price: 95,
            image: "/images/dishes/clay-pot-tofu.jpg",
          },
          {
            name: {
              en: "Stir-Fried Tofu with Mushrooms",
              fr: "Tofu sauté aux champignons",
              vi: "Nấm xào đậu hủ",
            },
            price: 95,
          },
          {
            name: {
              en: "Fried Tofu with Lemongrass",
              fr: "Tofu frit à la citronnelle",
              vi: "Đậu hủ chiên sả",
            },
            price: 85,
          },
          {
            name: {
              en: "Sautéed Morning Glory, Garlic",
              fr: "Liseron d'eau sauté à l'ail",
              vi: "Rau muống xào tỏi",
            },
            price: 85,
            image: "/images/dishes/bok-choy-pork.jpg",
          },
          {
            name: {
              en: "Egg & Bitter Melon Stir-Fry",
              fr: "Margose sautée aux œufs",
              vi: "Khổ qua xào trứng",
            },
            price: 95,
          },
          {
            name: {
              en: "Mixed Stir-Fried Vegetables",
              fr: "Légumes sautés mélangés",
              vi: "Rau củ xào thập cẩm",
            },
            price: 85,
          },
          {
            name: { en: "Egg Fried Rice", fr: "Riz sauté à l'œuf", vi: "Cơm chiên trứng" },
            price: 75,
          },
          {
            name: { en: "Steamed Rice", fr: "Riz vapeur", vi: "Cơm trắng" },
            price: 25,
          },
        ],
      },
    ],
  },
];

// Signature dishes shown in the "Specialties" carousel/grid above the full menu.
export const signatures: Dish[] = [
  {
    name: { en: "Fresh Spring Rolls", fr: "Rouleaux de printemps frais", vi: "Gỏi cuốn" },
    price: 115,
    image: "/images/dishes/fresh-spring-rolls.jpg",
  },
  {
    name: {
      en: "Sugarcane Grilled Chicken",
      fr: "Poulet grillé à la canne à sucre",
      vi: "Gà nướng mía",
    },
    price: 165,
    image: "/images/dishes/grilled-chicken-bowl.jpg",
  },
  {
    name: { en: "Fried Wontons", fr: "Wontons frits", vi: "Hoành thánh chiên" },
    price: 95,
    image: "/images/dishes/fried-wontons.jpg",
  },
  {
    name: { en: "Rice-Paper Wraps", fr: "Rouleaux de papier de riz", vi: "Thịt cuốn bánh tráng" },
    price: 165,
    image: "/images/dishes/rice-paper-rolls.jpg",
  },
  {
    name: { en: "Sautéed Noodles", fr: "Nouilles sautées", vi: "Mì xào bò" },
    price: 165,
    image: "/images/dishes/beef-stir-fry.jpg",
  },
  {
    name: { en: "Braised Pork & Eggs", fr: "Porc caramélisé aux œufs", vi: "Thịt heo kho trứng" },
    price: 165,
    image: "/images/dishes/clay-pot-tofu.jpg",
  },
];

export function formatPrice(price: number): string {
  return `${price}.000₫`;
}
