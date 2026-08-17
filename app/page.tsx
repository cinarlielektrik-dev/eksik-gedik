"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { products } from "@/lib/products";
import { useCart } from "./context/CartContext";

const categories = [
  { icon: "💗", name: "Cinsel Sağlık" },
  { icon: "🖤", name: "Kadın Fantezi Giyim" },
  { icon: "💫", name: "Çift Ürünleri" },
  { icon: "🔥", name: "Erkek Ürünleri" },
  { icon: "🌹", name: "Masaj & Bakım" },
  { icon: "✨", name: "Aksesuarlar" },
];

export default function HomePage() {
  const {
    addToCart,
    totalItems,
    totalPrice,
  } = useCart();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("Tümü");

  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const loginState = localStorage.getItem(
      "eksikgedik_logged_in"
    );

    const savedUser = localStorage.getItem(
      "eksikgedik_user"
    );

    if (loginState === "true") {
      setLoggedIn(true);
    }

    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);

        if (user?.name) {
          setUserName(user.name);
        }
      } catch {
        setUserName("");
      }
    }
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "Tümü" ||
        product.category === selectedCategory;

      const searchText = search
        .trim()
        .toLocaleLowerCase("tr-TR");

      const matchesSearch =
        searchText === "" ||
        product.name
          .toLocaleLowerCase("tr-TR")
          .includes(searchText) ||
        product.description
          .toLocaleLowerCase("tr-TR")
          .includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const formatPrice = (price: number) => {
    return price.toFixed(2).replace(".", ",");
  };

  return (
    <main className="min-h-screen bg-[#0b0b0f] text-white">
      {/* AGE / PRIVACY BAR */}
      <div className="border-b border-fuchsia-500/20 bg-black px-4 py-2 text-center text-xs text-gray-400">
        <span className="font-bold text-fuchsia-400">
          18+
        </span>{" "}
        Yetişkinlere özel ürünler • Gizli paketleme •
        Güvenli alışveriş
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0f]/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-4 py-4">
            {/* LOGO */}
            <Link
              href="/"
              className="group shrink-0"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 text-xl shadow-lg shadow-fuchsia-500/20">
                  ♥
                </div>

                <div>
                  <h1 className="text-xl font-black tracking-tight sm:text-2xl">
                    EKSİK{" "}
                    <span className="text-fuchsia-500">
                      GEDİK
                    </span>
                  </h1>

                  <p className="hidden text-[10px] uppercase tracking-[0.22em] text-gray-500 sm:block">
                    Yetişkin Yaşam Mağazası
                  </p>
                </div>
              </div>
            </Link>

            {/* SEARCH */}
            <div className="hidden flex-1 md:block">
              <div className="mx-auto flex max-w-2xl items-center rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 transition focus-within:border-fuchsia-500/50 focus-within:bg-white/[0.08]">
                <span className="mr-3 text-lg text-fuchsia-400">
                  🔎
                </span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Ürün, kategori veya marka ara..."
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* ACCOUNT + CART */}
            <div className="ml-auto flex items-center gap-2">
              {loggedIn ? (
                <Link
                  href="/hesabim"
                  className="hidden rounded-xl border border-white/10 px-4 py-3 text-sm font-bold transition hover:border-fuchsia-500/40 hover:bg-white/5 sm:block"
                >
                  👤{" "}
                  {userName || "Hesabım"}
                </Link>
              ) : (
                <Link
                  href="/giris"
                  className="rounded-xl border border-white/10 px-4 py-3 text-sm font-bold transition hover:border-fuchsia-500/40 hover:bg-white/5"
                >
                  <span>🔐</span>{" "}
                  <span className="hidden sm:inline">
                    Giriş Yap
                  </span>
                </Link>
              )}

              <Link
                href="/sepet"
                className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-700 px-4 py-3 text-sm font-black text-white shadow-lg shadow-fuchsia-700/20 transition hover:from-fuchsia-500 hover:to-purple-600"
              >
                🛒{" "}
                <span className="hidden sm:inline">
                  Sepet
                </span>{" "}
                ({totalItems})
              </Link>
            </div>
          </div>

          {/* MOBILE SEARCH */}
          <div className="pb-4 md:hidden">
            <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3">
              <span className="mr-3 text-fuchsia-400">
                🔎
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Ürün ara..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#170b18] via-[#0d0b12] to-[#08080b]">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-purple-700/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-fuchsia-300">
              <span>✦</span>
              EKSİK GEDİK
              <span>•</span>
              18+
            </div>

            <h2 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
              Kendini keşfet.
              <br />
              <span className="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
                Özgürlüğünü yaşa.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
              Yetişkin yaşamına özel seçilmiş ürünler,
              fantezi giyim ve kişisel bakım ürünleri.
              Güvenli alışveriş, gizli paketleme ve
              mahremiyet odaklı hizmet.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#urunler"
                className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-700 px-7 py-4 font-black text-white shadow-xl shadow-fuchsia-900/30 transition hover:from-fuchsia-500 hover:to-purple-600"
              >
                Koleksiyonu Keşfet →
              </a>

              {!loggedIn && (
                <Link
                  href="/kayit"
                  className="rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-bold text-white transition hover:border-fuchsia-500/40 hover:bg-white/10"
                >
                  Ücretsiz Üye Ol
                </Link>
              )}
            </div>

            {/* TRUST */}
            <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="text-xl">📦</div>
                <p className="mt-2 text-xs font-bold text-gray-300">
                  Gizli Paketleme
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="text-xl">🔒</div>
                <p className="mt-2 text-xs font-bold text-gray-300">
                  Güvenli Ödeme
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="text-xl">🚚</div>
                <p className="mt-2 text-xs font-bold text-gray-300">
                  Hızlı Kargo
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="text-xl">🖤</div>
                <p className="mt-2 text-xs font-bold text-gray-300">
                  Mahremiyet
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="border-b border-white/10 bg-[#0f0f14]">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-fuchsia-500">
                Kategoriler
              </p>

              <h3 className="mt-1 text-xl font-black">
                Sana özel keşfet
              </h3>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() =>
                setSelectedCategory("Tümü")
              }
              className={`shrink-0 rounded-2xl border px-5 py-3 text-sm font-bold transition ${
                selectedCategory === "Tümü"
                  ? "border-fuchsia-500 bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-900/20"
                  : "border-white/10 bg-white/[0.04] text-gray-300 hover:border-fuchsia-500/30 hover:bg-white/[0.08]"
              }`}
            >
              ✦ Tümü
            </button>

            {categories.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() =>
                  setSelectedCategory(category.name)
                }
                className={`shrink-0 rounded-2xl border px-5 py-3 text-sm font-bold transition ${
                  selectedCategory === category.name
                    ? "border-fuchsia-500 bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-900/20"
                    : "border-white/10 bg-white/[0.04] text-gray-300 hover:border-fuchsia-500/30 hover:bg-white/[0.08]"
                }`}
              >
                {category.icon}{" "}
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        id="urunler"
        className="mx-auto max-w-7xl px-4 py-12"
      >
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-fuchsia-500">
              Öne Çıkanlar
            </p>

            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Keşfetmeye başla
            </h2>

            <p className="mt-2 text-gray-500">
              {selectedCategory === "Tümü"
                ? "Senin için seçtiğimiz ürünler."
                : `${selectedCategory} koleksiyonu`}
            </p>
          </div>

          <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-gray-400">
            {filteredProducts.length} ürün
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center">
            <div className="text-5xl">♡</div>

            <h3 className="mt-5 text-xl font-black">
              Bu kategoride henüz ürün yok
            </h3>

            <p className="mt-2 text-gray-500">
              Yakında yeni ürünler eklenecek.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("Tümü");
              }}
              className="mt-6 rounded-xl bg-fuchsia-600 px-6 py-3 font-bold text-white transition hover:bg-fuchsia-500"
            >
              Tüm Ürünleri Gör
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#121218] shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-500/30 hover:shadow-fuchsia-950/20"
              >
                {/* PRODUCT IMAGE */}
                <Link
                  href={`/products/${product.id}`}
                  className="block"
                >
                  <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#19131c] to-[#0d0d12] text-8xl transition group-hover:scale-[1.01]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    <span className="relative transition duration-300 group-hover:scale-110">
                      {product.emoji}
                    </span>

                    <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs font-bold text-gray-300 backdrop-blur">
                      18+
                    </div>
                  </div>
                </Link>

                {/* PRODUCT INFO */}
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-fuchsia-500">
                    {product.category}
                  </p>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-2 block text-xl font-black transition hover:text-fuchsia-400"
                  >
                    {product.name}
                  </Link>

                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-6 flex items-end justify-between gap-3">
                    <div>
                      {product.oldPrice && (
                        <p className="text-sm text-gray-600 line-through">
                          {formatPrice(
                            product.oldPrice
                          )}{" "}
                          TL
                        </p>
                      )}

                      <p className="text-2xl font-black text-fuchsia-400">
                        {formatPrice(
                          product.price
                        )}{" "}
                        TL
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          emoji: product.emoji,
                        })
                      }
                      className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-700 px-4 py-3 text-sm font-black text-white transition hover:from-fuchsia-500 hover:to-purple-600"
                    >
                      + Sepete Ekle
                    </button>
                  </div>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-4 block text-center text-sm font-bold text-gray-500 transition hover:text-fuchsia-400"
                  >
                    Ürün Detayını Gör →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* PRIVACY BANNER */}
      <section className="border-y border-fuchsia-500/10 bg-gradient-to-r from-[#160c17] to-[#100b16]">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <div className="text-3xl">📦</div>
              <h3 className="mt-3 font-black">
                Gizli Paketleme
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Siparişleriniz sade ve dikkat çekmeyen
                paketlerle hazırlanır.
              </p>
            </div>

            <div>
              <div className="text-3xl">🔐</div>
              <h3 className="mt-3 font-black">
                Güvenli Alışveriş
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Kişisel bilgilerinizin gizliliğine önem
                veriyoruz.
              </p>
            </div>

            <div>
              <div className="text-3xl">💗</div>
              <h3 className="mt-3 font-black">
                Kendin Ol
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Yetişkin yaşamına dair seçimlerini
                özgürce keşfet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CART SUMMARY */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 sm:left-auto sm:right-6 sm:w-96">
          <Link
            href="/sepet"
            className="flex items-center justify-between rounded-2xl border border-fuchsia-500/20 bg-[#17131b]/95 px-5 py-4 text-white shadow-2xl shadow-black/50 backdrop-blur transition hover:border-fuchsia-500/40"
          >
            <div>
              <p className="text-sm text-gray-500">
                Sepetiniz
              </p>

              <p className="font-black">
                {totalItems} ürün
              </p>
            </div>

            <div className="text-right">
              <p className="text-lg font-black text-fuchsia-400">
                {formatPrice(totalPrice)} TL
              </p>

              <p className="text-xs text-gray-500">
                Sepete Git →
              </p>
            </div>
          </Link>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black px-4 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-4">
            {/* BRAND */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700">
                  ♥
                </div>

                <h2 className="text-2xl font-black">
                  EKSİK{" "}
                  <span className="text-fuchsia-500">
                    GEDİK
                  </span>
                </h2>
              </div>

              <p className="mt-4 max-w-md text-sm leading-6 text-gray-500">
                Yetişkin yaşamına özel ürünler,
                fantezi giyim ve kişisel bakım
                seçenekleri. Mahremiyet ve güven
                bizim için önceliklidir.
              </p>

              <div className="mt-5 inline-flex rounded-full border border-fuchsia-500/20 bg-fuchsia-500/5 px-4 py-2 text-xs font-bold text-fuchsia-400">
                18+ Yetişkinlere Özel
              </div>
            </div>

            {/* MENU */}
            <div>
              <h3 className="font-black">
                Hızlı Menü
              </h3>

              <div className="mt-4 space-y-3 text-sm text-gray-500">
                <Link
                  href="/"
                  className="block transition hover:text-fuchsia-400"
                >
                  Ana Sayfa
                </Link>

                <Link
                  href="/sepet"
                  className="block transition hover:text-fuchsia-400"
                >
                  Sepet
                </Link>

                {loggedIn ? (
                  <Link
                    href="/hesabim"
                    className="block transition hover:text-fuchsia-400"
                  >
                    Hesabım
                  </Link>
                ) : (
                  <Link
                    href="/giris"
                    className="block transition hover:text-fuchsia-400"
                  >
                    Giriş Yap
                  </Link>
                )}

                <Link
                  href="/kayit"
                  className="block transition hover:text-fuchsia-400"
                >
                  Üye Ol
                </Link>
              </div>
            </div>

            {/* CATEGORIES */}
            <div>
              <h3 className="font-black">
                Kategoriler
              </h3>

              <div className="mt-4 space-y-3 text-sm text-gray-500">
                {categories.slice(0, 5).map(
                  (category) => (
                    <button
                      key={category.name}
                      type="button"
                      onClick={() =>
                        setSelectedCategory(
                          category.name
                        )
                      }
                      className="block text-left transition hover:text-fuchsia-400"
                    >
                      {category.icon}{" "}
                      {category.name}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-xs text-gray-600">
            © 2026 Eksik Gedik. Tüm hakları saklıdır.
            18 yaşından küçükler için uygun değildir.
          </div>
        </div>
      </footer>
    </main>
  );
}