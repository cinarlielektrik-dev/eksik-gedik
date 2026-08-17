export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  emoji: string;
  category: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Luna Mini Masaj Cihazi",
    description:
      "Kompakt tasarimiyla kisisel bakim ve rahatlama icin ideal, sik ve kullanimi kolay masaj cihazi.",
    price: 699,
    oldPrice: 849,
    emoji: "LOVE",
    category: "Cinsel Saglik",
  },
  {
    id: 2,
    name: "Velvet Dantel Babydoll",
    description:
      "Zarif dantel detaylari ve sik tasarimiyla ozel anlar icin hazirlanmis kadin fantezi giyim urunu.",
    price: 899,
    oldPrice: 1099,
    emoji: "BLACK",
    category: "Kadin Fantezi Giyim",
  },
  {
    id: 3,
    name: "Couple Love Set",
    description:
      "Ciftlerin birlikte kesfedebilecegi ozel urunlerden olusan romantik baslangic seti.",
    price: 1299,
    oldPrice: 1499,
    emoji: "LOVE",
    category: "Cift Urunleri",
  },
  {
    id: 4,
    name: "Black Edition Erkek Bakim Seti",
    description:
      "Kisisel bakim ve ozel yasam icin tasarlanmis sik erkek bakim seti.",
    price: 799,
    emoji: "PREMIUM",
    category: "Erkek Urunleri",
  },
  {
    id: 5,
    name: "Silky Body Oil",
    description:
      "Cilt bakim rutininize eslik eden, ipeksi his birakan ozel bakim yagi.",
    price: 449,
    oldPrice: 549,
    emoji: "ROSE",
    category: "Masaj ve Bakim",
  },
  {
    id: 6,
    name: "Midnight Aksesuar Seti",
    description:
      "Ozel anlariniza farkli bir dokunus katmak icin hazirlanmis sik aksesuar seti.",
    price: 599,
    emoji: "STAR",
    category: "Aksesuarlar",
  },
  {
    id: 7,
    name: "Velvet Lace Jartiyer Seti",
    description:
      "Dantel dokusu ve zarif detaylariyla tamamlayici kadin fantezi giyim seti.",
    price: 749,
    oldPrice: 899,
    emoji: "ROSE",
    category: "Kadin Fantezi Giyim",
  },
  {
    id: 8,
    name: "Premium Wellness Masaj Cihazi",
    description:
      "Modern tasarima sahip, kisisel rahatlama ve wellness deneyimi icin gelistirilmis masaj cihazi.",
    price: 1199,
    oldPrice: 1399,
    emoji: "PREMIUM",
    category: "Cinsel Saglik",
  },
  {
    id: 9,
    name: "Couple Night Box",
    description:
      "Ciftlere ozel hazirlanmis, birlikte keyifli vakit gecirmek icin tasarlanan premium kutu.",
    price: 1599,
    emoji: "BLACK",
    category: "Cift Urunleri",
  },
  {
    id: 10,
    name: "Gentleman Intimate Care",
    description:
      "Erkeklere yonelik kisisel bakim ve wellness urunlerinden olusan ozel bakim paketi.",
    price: 649,
    emoji: "PREMIUM",
    category: "Erkek Urunleri",
  },
  {
    id: 11,
    name: "Silk Touch Body Lotion",
    description:
      "Gunluk bakim icin hafif dokulu, hos kokulu ve yumusak his birakan vucut bakim urunu.",
    price: 329,
    emoji: "LOVE",
    category: "Masaj ve Bakim",
  },
  {
    id: 12,
    name: "Midnight Gift Box",
    description:
      "Ozel gunler ve ciftlere hediye etmek icin hazirlanmis sik yetiskin yasam kutusu.",
    price: 999,
    oldPrice: 1199,
    emoji: "GIFT",
    category: "Aksesuarlar",
  },
];

export function getProducts(): Product[] {
  if (typeof window === "undefined") {
    return products;
  }

  const saved = localStorage.getItem("eksikgedik_products");

  if (!saved) {
    return products;
  }

  try {
    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return products;
    }

    return parsed as Product[];
  } catch {
    return products;
  }
}
