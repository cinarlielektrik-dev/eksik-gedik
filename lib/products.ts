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
    name: "Süt 1 L",
    description: "Günlük taze süt",
    price: 49.9,
    oldPrice: 59.9,
    emoji: "🥛",
    category: "Temel Gıda",
  },
  {
    id: 2,
    name: "Beyaz Ekmek",
    description: "Taze fırın ekmeği",
    price: 24.9,
    emoji: "🍞",
    category: "Fırın & Kahvaltı",
  },
  {
    id: 3,
    name: "Kola 1 L",
    description: "Serinletici içecek",
    price: 54.9,
    oldPrice: 64.9,
    emoji: "🥤",
    category: "İçecek",
  },
  {
    id: 4,
    name: "Çikolata",
    description: "Sütlü çikolata",
    price: 39.9,
    emoji: "🍫",
    category: "Atıştırmalık",
  },
  {
    id: 5,
    name: "Bulaşık Deterjanı",
    description: "Güçlü temizlik",
    price: 89.9,
    oldPrice: 109.9,
    emoji: "🧴",
    category: "Temizlik",
  },
  {
    id: 6,
    name: "Kedi Maması",
    description: "Yetişkin kedi maması",
    price: 129.9,
    emoji: "🐱",
    category: "Evcil Hayvan",
  },
];

/*
 * Admin panelinde localStorage'a kaydedilen
 * ürünleri almak için kullanılır.
 *
 * Server tarafında çalışırken varsayılan ürünleri
 * döndürür.
 */
export function getProducts(): Product[] {
  if (typeof window === "undefined") {
    return products;
  }

  const saved = localStorage.getItem(
    "eksikgedik_products"
  );

  if (!saved) {
    return products;
  }

  try {
    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return products;
    }

    return parsed;
  } catch {
    return products;
  }
}