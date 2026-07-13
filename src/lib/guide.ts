// Phú Quốc island guide — curated places and services for travellers.
// Deliberately concise: every note is one line. Every display string is a
// Loc ({ en, fr, vi }), following the same pattern as menu.ts and faq.ts.

import type { Loc } from "./i18n/config";
import type { QA } from "./faq";

export type GuideItem = {
  name: Loc;
  tag: Loc;
  note: Loc;
  /** Small contact line shown under the note (kept in one language). */
  contact?: string;
  /** Internal or external link. */
  href?: string;
  /** Not yet open for listings. */
  soon?: boolean;
};

export type GuideCategory = {
  id: string;
  title: Loc;
  sub: Loc;
  items: GuideItem[];
};

export const guideCategories: GuideCategory[] = [
  {
    id: "essentials",
    title: { en: "Essentials", fr: "L'essentiel", vi: "Thiết yếu" },
    sub: {
      en: "Land, connect, explore — no surprises.",
      fr: "Atterrir, se connecter, explorer — sans surprise.",
      vi: "Hạ cánh, kết nối, khám phá — không bất ngờ.",
    },
    items: [
      {
        name: { en: "Weather Watch", fr: "Météo en direct", vi: "Thời tiết trực tiếp" },
        tag: { en: "Weather", fr: "Météo", vi: "Thời tiết" },
        note: {
          en: "Live sky, wind and rain for Dương Đông and An Thới.",
          fr: "Ciel, vent et pluie en direct pour Dương Đông et An Thới.",
          vi: "Trời, gió và mưa trực tiếp cho Dương Đông và An Thới.",
        },
      },
      {
        name: { en: "SIM & eSIM at the Airport", fr: "SIM & eSIM à l'aéroport", vi: "SIM & eSIM tại sân bay" },
        tag: { en: "Connectivity", fr: "Connexion", vi: "Kết nối" },
        note: {
          en: "Viettel, MobiFone or VNPT — installed before your luggage arrives.",
          fr: "Viettel, MobiFone ou VNPT — installée avant vos bagages.",
          vi: "Viettel, MobiFone hay VNPT — cài xong trước khi hành lý ra.",
        },
      },
      {
        name: { en: "Cash & Cards", fr: "Espèces & cartes", vi: "Tiền mặt & thẻ" },
        tag: { en: "Money", fr: "Argent", vi: "Tiền tệ" },
        note: {
          en: "Fair exchange rates and fee-free ATMs near Long Beach.",
          fr: "Taux honnêtes et distributeurs sans frais près de Long Beach.",
          vi: "Tỷ giá tốt và ATM miễn phí gần Bãi Trường.",
        },
      },
    ],
  },
  {
    id: "transport",
    title: { en: "Getting Around", fr: "Se déplacer", vi: "Di chuyển" },
    sub: {
      en: "Scooters, taxis and boats — with trusted contacts.",
      fr: "Scooters, taxis et bateaux — avec des contacts de confiance.",
      vi: "Xe máy, taxi và tàu — với liên hệ đáng tin cậy.",
    },
    items: [
      {
        name: { en: "Moto Rental Phú Quốc", fr: "Moto Rental Phú Quốc", vi: "Moto Rental Phú Quốc" },
        tag: { en: "Scooters", fr: "Scooters", vi: "Xe máy" },
        note: {
          en: "Well-kept bikes, delivered to your door. English & Russian spoken.",
          fr: "Motos entretenues, livrées à votre porte. Anglais & russe parlés.",
          vi: "Xe bảo dưỡng tốt, giao tận nơi. Nói tiếng Anh & Nga.",
        },
        contact: "WhatsApp +84 93 340 05 56",
      },
      {
        name: { en: "Taxi & Grab", fr: "Taxi & Grab", vi: "Taxi & Grab" },
        tag: { en: "Rides", fr: "Trajets", vi: "Đi lại" },
        note: {
          en: "Fixed fares to the airport, Sao Beach and the north.",
          fr: "Tarifs fixes vers l'aéroport, Sao Beach et le nord.",
          vi: "Giá cố định đến sân bay, Bãi Sao và phía bắc.",
        },
      },
      {
        name: { en: "Ferries to the Mainland", fr: "Ferries vers le continent", vi: "Phà về đất liền" },
        tag: { en: "Boats", fr: "Bateaux", vi: "Tàu" },
        note: {
          en: "Fast boats to Hà Tiên and Rạch Giá with official operators.",
          fr: "Navettes rapides vers Hà Tiên et Rạch Giá, opérateurs officiels.",
          vi: "Tàu cao tốc đi Hà Tiên và Rạch Giá, hãng chính thức.",
        },
      },
    ],
  },
  {
    id: "sea",
    title: { en: "Sea & Adventure", fr: "Mer & aventure", vi: "Biển & phiêu lưu" },
    sub: {
      en: "Salt water days, for every budget and tide.",
      fr: "Des journées d'eau salée, pour chaque budget et chaque marée.",
      vi: "Những ngày biển mặn, cho mọi ngân sách và con nước.",
    },
    items: [
      {
        name: { en: "Island Hopping Cruise", fr: "Croisière entre les îles", vi: "Du thuyền quanh đảo" },
        tag: { en: "Boat trip", fr: "Bateau", vi: "Tour thuyền" },
        note: {
          en: "A full day at sea — fishing, snorkeling and lunch on board.",
          fr: "Une journée en mer — pêche, snorkeling et déjeuner à bord.",
          vi: "Một ngày trên biển — câu cá, lặn ngắm san hô và ăn trưa trên thuyền.",
        },
      },
      {
        name: { en: "Viet Sail Phú Quốc", fr: "Viet Sail Phú Quốc", vi: "Viet Sail Phú Quốc" },
        tag: { en: "Sailing", fr: "Voile", vi: "Thuyền buồm" },
        note: {
          en: "Guided sailing sessions and training on the open water.",
          fr: "Sorties en voilier guidées et initiation en pleine mer.",
          vi: "Chèo thuyền buồm có hướng dẫn và huấn luyện trên biển.",
        },
        contact: "facebook.com/vietsailing",
        href: "https://facebook.com/vietsailing",
      },
      {
        name: { en: "Jerry's Jungle Tours", fr: "Jerry's Jungle Tours", vi: "Jerry's Jungle Tours" },
        tag: { en: "Eco tours", fr: "Éco-tours", vi: "Tour sinh thái" },
        note: {
          en: "Forests, hidden coves and villages — no cement, just nature.",
          fr: "Forêts, criques cachées et villages — pas de béton, juste la nature.",
          vi: "Rừng, vịnh kín và làng chài — không bê tông, chỉ có thiên nhiên.",
        },
      },
      {
        name: { en: "Scuba Diving", fr: "Plongée sous-marine", vi: "Lặn biển" },
        tag: { en: "Diving", fr: "Plongée", vi: "Lặn" },
        note: {
          en: "PADI schools and reef dives around the southern islands.",
          fr: "Écoles PADI et plongées sur les récifs des îles du sud.",
          vi: "Trường PADI và lặn san hô quanh quần đảo phía nam.",
        },
      },
    ],
  },
  {
    id: "taste",
    title: { en: "Food, Coffee & Nightlife", fr: "Table, café & soirées", vi: "Ẩm thực, cà phê & đêm" },
    sub: {
      en: "Where to eat, sip and stay out late.",
      fr: "Où manger, siroter et veiller tard.",
      vi: "Nơi ăn, nhâm nhi và thức khuya.",
    },
    items: [
      {
        name: { en: "Grandma's Kitchen", fr: "Grandma's Kitchen", vi: "Grandma's Kitchen" },
        tag: { en: "Restaurant", fr: "Restaurant", vi: "Nhà hàng" },
        note: {
          en: "Vietnamese & French home cooking under the lanterns.",
          fr: "Cuisine familiale vietnamienne & française sous les lanternes.",
          vi: "Món Việt & Pháp nấu tại nhà dưới ánh đèn lồng.",
        },
        href: "/",
      },
      {
        name: { en: "Grandma's Corner", fr: "Grandma's Corner", vi: "Grandma's Corner" },
        tag: { en: "Café", fr: "Café", vi: "Cà phê" },
        note: {
          en: "Phin coffee and homemade desserts, right across the lane.",
          fr: "Café phin et desserts maison, juste en face.",
          vi: "Cà phê phin và tráng miệng nhà làm, ngay đối diện.",
        },
        href: "/grandmas-corner",
      },
      {
        name: { en: "Beach Bars & Sunsets", fr: "Bars de plage & couchers de soleil", vi: "Bar biển & hoàng hôn" },
        tag: { en: "Bars", fr: "Bars", vi: "Quán bar" },
        note: {
          en: "Golden-hour spots and live music by the water.",
          fr: "Adresses dorées et musique live au bord de l'eau.",
          vi: "Điểm ngắm hoàng hôn và nhạc sống bên bờ biển.",
        },
        soon: true,
      },
    ],
  },
  {
    id: "care",
    title: { en: "Wellness & Admin", fr: "Bien-être & démarches", vi: "Sức khỏe & thủ tục" },
    sub: {
      en: "Health, paperwork and peace of mind — bilingual where possible.",
      fr: "Santé, paperasse et sérénité — bilingue quand c'est possible.",
      vi: "Sức khỏe, giấy tờ và an tâm — song ngữ khi có thể.",
    },
    items: [
      {
        name: { en: "Spa & Massage", fr: "Spa & massages", vi: "Spa & mát-xa" },
        tag: { en: "Wellness", fr: "Bien-être", vi: "Thư giãn" },
        note: {
          en: "Trained therapists, clean linens, in-villa options.",
          fr: "Praticiens formés, linge impeccable, service en villa.",
          vi: "Kỹ thuật viên lành nghề, khăn sạch, phục vụ tại villa.",
        },
        soon: true,
      },
      {
        name: { en: "Clinics & Dentists", fr: "Cliniques & dentistes", vi: "Phòng khám & nha sĩ" },
        tag: { en: "Health", fr: "Santé", vi: "Y tế" },
        note: {
          en: "24/7 care and English-speaking practitioners.",
          fr: "Soins 24h/24 et praticiens anglophones.",
          vi: "Chăm sóc 24/7 và bác sĩ nói tiếng Anh.",
        },
        soon: true,
      },
      {
        name: { en: "Visa & Immigration", fr: "Visa & immigration", vi: "Visa & xuất nhập cảnh" },
        tag: { en: "Admin", fr: "Démarches", vi: "Thủ tục" },
        note: {
          en: "Extensions and paperwork with clear checklists.",
          fr: "Prolongations et formalités avec des listes claires.",
          vi: "Gia hạn và giấy tờ với hướng dẫn rõ ràng.",
        },
        soon: true,
      },
    ],
  },
  {
    id: "culture",
    title: { en: "Culture & Classes", fr: "Culture & ateliers", vi: "Văn hóa & lớp học" },
    sub: {
      en: "Slow days, souvenirs and hands-on afternoons.",
      fr: "Journées douces, souvenirs et après-midis créatifs.",
      vi: "Ngày thong thả, quà lưu niệm và buổi chiều trải nghiệm.",
    },
    items: [
      {
        name: { en: "Pepper & Fish-Sauce Trails", fr: "Routes du poivre & du nước mắm", vi: "Hành trình tiêu & nước mắm" },
        tag: { en: "Heritage", fr: "Patrimoine", vi: "Di sản" },
        note: {
          en: "Pepper farms, fish-sauce houses and island history.",
          fr: "Fermes de poivre, maisons de nước mắm et histoire de l'île.",
          vi: "Vườn tiêu, nhà thùng nước mắm và lịch sử đảo.",
        },
        soon: true,
      },
      {
        name: { en: "Markets & Boutiques", fr: "Marchés & boutiques", vi: "Chợ & cửa hàng" },
        tag: { en: "Shopping", fr: "Shopping", vi: "Mua sắm" },
        note: {
          en: "Night-market picks and handmade crafts worth the suitcase space.",
          fr: "Trouvailles du marché de nuit et artisanat qui mérite sa place dans la valise.",
          vi: "Đồ hay ở chợ đêm và thủ công đáng mang về.",
        },
        soon: true,
      },
      {
        name: { en: "Cooking Classes", fr: "Cours de cuisine", vi: "Lớp nấu ăn" },
        tag: { en: "Classes", fr: "Ateliers", vi: "Lớp học" },
        note: {
          en: "Morning market visits and Vietnamese recipes to take home.",
          fr: "Visites du marché le matin et recettes vietnamiennes à ramener.",
          vi: "Đi chợ buổi sáng và công thức Việt mang về nhà.",
        },
        soon: true,
      },
    ],
  },
];

// Condensed traveller FAQ for the guide page.
export const guideFaqs: QA[] = [
  {
    q: {
      en: "Where should I rent a moto?",
      fr: "Où louer une moto ?",
      vi: "Thuê xe máy ở đâu?",
    },
    a: {
      en: "Dương Đông and Long Beach have the best choice. Pick partners who include helmets, never keep your passport, and deliver to your hotel.",
      fr: "Dương Đông et Long Beach offrent le meilleur choix. Choisissez des loueurs qui fournissent le casque, ne gardent jamais votre passeport et livrent à l'hôtel.",
      vi: "Dương Đông và Bãi Trường có nhiều lựa chọn nhất. Chọn nơi có mũ bảo hiểm, không giữ hộ chiếu và giao xe tận khách sạn.",
    },
  },
  {
    q: {
      en: "Which SIM card works best?",
      fr: "Quelle carte SIM choisir ?",
      vi: "SIM nào tốt nhất?",
    },
    a: {
      en: "Viettel and Vinaphone have the strongest coverage island-wide. Grab one at the airport or have it delivered to your hotel.",
      fr: "Viettel et Vinaphone ont la meilleure couverture sur toute l'île. Prenez-en une à l'aéroport ou faites-la livrer à l'hôtel.",
      vi: "Viettel và Vinaphone phủ sóng tốt nhất toàn đảo. Mua ở sân bay hoặc giao tận khách sạn.",
    },
  },
  {
    q: {
      en: "How do I reach the mainland?",
      fr: "Comment rejoindre le continent ?",
      vi: "Về đất liền bằng cách nào?",
    },
    a: {
      en: "Fast ferries run to Hà Tiên and Rạch Giá, with bus links to Hồ Chí Minh City. Book early and check luggage limits.",
      fr: "Des ferries rapides desservent Hà Tiên et Rạch Giá, avec des bus vers Hồ Chí Minh-Ville. Réservez tôt et vérifiez les limites de bagages.",
      vi: "Tàu cao tốc đi Hà Tiên và Rạch Giá, có xe buýt nối tuyến về TP. Hồ Chí Minh. Đặt sớm và kiểm tra hành lý.",
    },
  },
  {
    q: {
      en: "What are the must-do day trips?",
      fr: "Quelles excursions ne pas manquer ?",
      vi: "Những chuyến đi trong ngày không nên bỏ lỡ?",
    },
    a: {
      en: "Boat trips to the southern islands, diving, pepper farms and the fish-sauce houses top the list — pick weather-friendly days in rainy season.",
      fr: "Les sorties en bateau vers les îles du sud, la plongée, les fermes de poivre et les maisons de nước mắm arrivent en tête — choisissez les jours cléments en saison des pluies.",
      vi: "Tour thuyền quần đảo phía nam, lặn biển, vườn tiêu và nhà thùng nước mắm — chọn ngày đẹp trời trong mùa mưa.",
    },
  },
];
