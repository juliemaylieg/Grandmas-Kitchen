// Frequently asked questions. Answers are localized; the English text also
// feeds the FAQPage structured data (SEO rich results) in app/page.tsx.

import type { Loc } from "./i18n/config";

export type QA = { id?: string; q: Loc; a: Loc };

export const faqs: QA[] = [
  {
    q: {
      en: "Do I need to book a table?",
      fr: "Faut-il réserver une table ?",
      vi: "Tôi có cần đặt bàn trước không?",
    },
    a: {
      en: "Walk-ins are always welcome, but we fill up under the lanterns most evenings. For dinner, a quick WhatsApp message guarantees your spot.",
      fr: "Les visites spontanées sont toujours les bienvenues, mais nous affichons souvent complet le soir sous les lanternes. Pour le dîner, un petit message WhatsApp garantit votre place.",
      vi: "Khách vãng lai luôn được chào đón, nhưng buổi tối dưới ánh đèn lồng thường kín chỗ. Với bữa tối, một tin nhắn WhatsApp nhanh sẽ giữ chỗ cho bạn.",
    },
  },
  {
    q: {
      en: "Where exactly are you?",
      fr: "Où êtes-vous exactement ?",
      vi: "Chính xác thì các bạn ở đâu?",
    },
    a: {
      en: "118/3 Trần Hưng Đạo, Dương Đông — a short ride from the night market and Long Beach. Look for the lanterns and the homemade chalkboard.",
      fr: "118/3 Trần Hưng Đạo, Dương Đông — à quelques minutes du marché de nuit et de Long Beach. Cherchez les lanternes et l'ardoise faite maison.",
      vi: "118/3 Trần Hưng Đạo, Dương Đông — cách chợ đêm và Bãi Dài một quãng ngắn. Hãy tìm những chiếc đèn lồng và tấm bảng phấn viết tay.",
    },
  },
  {
    q: {
      en: "Do you have vegetarian options?",
      fr: "Avez-vous des options végétariennes ?",
      vi: "Các bạn có món chay không?",
    },
    a: {
      en: "Plenty. There's a full vegetarian section, and most dishes can be made meat-free — just let us know.",
      fr: "Beaucoup. Il y a une section végétarienne complète, et la plupart des plats peuvent être préparés sans viande — dites-le-nous simplement.",
      vi: "Rất nhiều. Có hẳn một mục chay riêng, và hầu hết các món đều có thể làm không thịt — chỉ cần báo với chúng tôi.",
    },
  },
  {
    q: {
      en: "Is everything really homemade?",
      fr: "Est-ce que tout est vraiment fait maison ?",
      vi: "Mọi thứ có thật sự được làm tại nhà không?",
    },
    a: {
      en: "Yes. The rice-paper rolls are folded each morning, the braises are slow-cooked in clay pots, and the pasta is made fresh in-house.",
      fr: "Oui. Les rouleaux de papier de riz sont pliés chaque matin, les plats mijotent lentement en marmite d'argile et les pâtes sont fraîchement préparées sur place.",
      vi: "Đúng vậy. Bánh tráng được cuốn mỗi sáng, các món kho được nấu chậm trong nồi đất, và mì được làm tươi tại chỗ.",
    },
  },
  {
    q: {
      en: "What's on the French side of the menu?",
      fr: "Qu'y a-t-il du côté français du menu ?",
      vi: "Phần món Pháp trong thực đơn có gì?",
    },
    a: {
      en: "Duck confit, lamb shank, entrecôte, beef carpaccio and homemade tagliatelle — classic bistro plates cooked with island-fresh produce.",
      fr: "Confit de canard, souris d'agneau, entrecôte, carpaccio de bœuf et tagliatelles maison — des plats de bistro classiques cuisinés avec des produits frais de l'île.",
      vi: "Vịt confit, đùi cừu, entrecôte, carpaccio bò và mì tagliatelle nhà làm — những món bistro cổ điển nấu cùng nguyên liệu tươi của đảo.",
    },
  },
  {
    q: {
      en: "Can I order takeaway?",
      fr: "Puis-je commander à emporter ?",
      vi: "Tôi có thể đặt mang đi không?",
    },
    a: {
      en: "Of course. Call or WhatsApp your order and we'll have it boxed and ready when you arrive.",
      fr: "Bien sûr. Appelez ou écrivez votre commande sur WhatsApp et nous l'aurons emballée et prête à votre arrivée.",
      vi: "Tất nhiên. Gọi điện hoặc nhắn WhatsApp đơn của bạn, chúng tôi sẽ đóng hộp sẵn sàng khi bạn đến.",
    },
  },
  {
    q: {
      en: "Is it family-friendly?",
      fr: "Est-ce adapté aux familles ?",
      vi: "Nơi này có phù hợp với gia đình không?",
    },
    a: {
      en: "Very. High chairs are available and the relaxed garden setting is easy with children.",
      fr: "Tout à fait. Des chaises hautes sont disponibles et le cadre détendu du jardin se prête bien aux enfants.",
      vi: "Rất phù hợp. Có ghế cho em bé và không gian vườn thư giãn rất dễ chịu với trẻ nhỏ.",
    },
  },
  {
    id: "corner",
    q: {
      en: "Is there somewhere for coffee and dessert?",
      fr: "Y a-t-il un endroit pour un café et un dessert ?",
      vi: "Có chỗ nào để uống cà phê và ăn tráng miệng không?",
    },
    a: {
      en: "Yes — Grandma's Corner, our little café right across from the restaurant, serves Vietnamese coffee and homemade desserts all day.",
      fr: "Oui — Grandma's Corner, notre petit café juste en face du restaurant, sert café vietnamien et desserts maison toute la journée.",
      vi: "Có — Grandma's Corner, quán cà phê nhỏ ngay đối diện nhà hàng, phục vụ cà phê Việt và món tráng miệng nhà làm suốt cả ngày.",
    },
  },
];
