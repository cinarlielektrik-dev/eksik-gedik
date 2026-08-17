"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { products } from "@/lib/products";
import { useCart } from "./context/CartContext";

const categories = [
  { icon: "🥛", name: "Temel Gıda" },
  { icon: "🍞", name: "Fırın & Kahvaltı" },
  { icon: "🥤", name: "İçecek" },
  { icon: "🍫", name: "Atıştırmalık" },
  { icon: "🧴", name: "Temizlik" },
  { icon: "🐱", name: "Evcil Hayvan" },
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
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">
          {/* LOGO */}
          <Link
            href="/"
            className="shrink-0"
          >
            <h1 className="text-xl font-black text-purple-700 sm:text-2xl">
              EKSİK GEDİK
            </h1>

            <p className="hidden text-xs text-gray-500 sm:block">
              Aradığın ne varsa burada.
            </p>
          </Link>

          {/* SEARCH */}
          <div className="hidden flex-1 md:block">
            <div className="flex items-center rounded-xl bg-gray-100 px-4 py-3">
              <span className="mr-3 text-lg">
                🔎
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Ürün ara..."
                className="w-full bg-transparent outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* ACCOUNT + CART */}
          <div className="ml-auto flex items-center gap-2">
            {loggedIn ? (
              <Link
                href="/hesabim"
                className="hidden rounded-xl border border-gray-200 px-4 py-3 font-bold transition hover:bg-gray-100 sm:block"
              >
                👤{" "}
                {userName
                  ? userName
                  : "Hesabım"}
              </Link>
            ) : (
              <Link
                href="/giris"
                className="rounded-xl border border-gray-200 px-4 py-3 font-bold transition hover:bg-gray-100"
              >
                🔐{" "}
                <span className="hidden sm:inline">
                  Giriş Yap
                </span>
                <span className="sm:hidden">
                  Giriş
                </span>
              </Link>
            )}

            <Link
              href="/sepet"
              className="rounded-xl bg-purple-700 px-4 py-3 font-bold text-white transition hover:bg-purple-800"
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
        <div className="mx-auto block max-w-7xl px-4 pb-4 md:hidden">
          <div className="flex items-center rounded-xl bg-gray-100 px-4 py-3">
            <span className="mr-3 text-lg">
              🔎
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Ürün ara..."
              className="w-full bg-transparent outline-none placeholder:text-gray-400"
            />
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-purple-700">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="max-w-2xl text-white">
            <p className="text-sm font-bold uppercase tracking-wider text-purple-200">
              EKSİK GEDİK MARKET
            </p>

            <h2 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
              Evinde eksik ne varsa,
              <br />
              bizde var. 🛒
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-7 text-purple-100">
              Günlük ihtiyaçlarından atıştırmalıklara,
              içeceklerden temizlik ürünlerine kadar
              aradığın her şeyi kolayca bul.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#urunler"
                className="rounded-xl bg-white px-6 py-3 font-black text-purple-700 transition hover:bg-gray-100"
              >
                Ürünleri Keşfet →
              </a>

              {!loggedIn && (
                <Link
                  href="/giris"
                  className="rounded-xl border border-white/30 px-6 py-3 font-bold text-white transition hover:bg-white/10"
                >
                  Hesabına Giriş Yap
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex gap-3 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() =>
                setSelectedCategory("Tümü")
              }
              className={`shrink-0 rounded-xl px-5 py-3 font-bold transition ${
                selectedCategory === "Tümü"
                  ? "bg-purple-700 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              🛍️ Tümü
            </button>

            {categories.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() =>
                  setSelectedCategory(category.name)
                }
                className={`shrink-0 rounded-xl px-5 py-3 font-bold transition ${
                  selectedCategory === category.name
                    ? "bg-purple-700 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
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
        className="mx-auto max-w-7xl px-4 py-10"
      >
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold text-purple-700">
              ÜRÜNLER
            </p>

            <h2 className="mt-1 text-3xl font-black">
              İhtiyacın olanlar
            </h2>

            <p className="mt-2 text-gray-500">
              {selectedCategory === "Tümü"
                ? "Tüm ürünlerimizi keşfet."
                : `${selectedCategory} ürünleri`}
            </p>
          </div>

          <div className="text-sm font-semibold text-gray-500">
            {filteredProducts.length} ürün
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
            <div className="text-6xl">
              🔎
            </div>

            <h3 className="mt-5 text-xl font-black">
              Ürün bulunamadı
            </h3>

            <p className="mt-2 text-gray-500">
              Arama kelimenizi veya kategoriyi
              değiştirmeyi deneyin.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("Tümü");
              }}
              className="mt-6 rounded-xl bg-purple-700 px-6 py-3 font-bold text-white hover:bg-purple-800"
            >
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                {/* PRODUCT IMAGE */}
                <Link
                  href={`/products/${product.id}`}
                  className="block"
                >
                  <div className="flex h-52 items-center justify-center bg-gray-100 text-8xl">
                    {product.emoji}
                  </div>
                </Link>

                {/* PRODUCT INFO */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-purple-700">
                        {product.category}
                      </p>

                      <Link
                        href={`/products/${product.id}`}
                        className="mt-1 block text-xl font-black hover:text-purple-700"
                      >
                        {product.name}
                      </Link>
                    </div>
                  </div>

                  <p className="mt-2 text-sm text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-end justify-between gap-3">
                    <div>
                      {product.oldPrice && (
                        <p className="text-sm text-gray-400 line-through">
                          {formatPrice(
                            product.oldPrice
                          )}{" "}
                          TL
                        </p>
                      )}

                      <p className="text-2xl font-black text-purple-700">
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
                      className="rounded-xl bg-purple-700 px-4 py-3 font-black text-white transition hover:bg-purple-800"
                    >
                      + Sepete Ekle
                    </button>
                  </div>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-3 block text-center text-sm font-bold text-gray-500 hover:text-purple-700"
                  >
                    Ürün Detayını Gör →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CART SUMMARY */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 sm:left-auto sm:right-6 sm:w-96">
          <Link
            href="/sepet"
            className="flex items-center justify-between rounded-2xl bg-gray-900 px-5 py-4 text-white shadow-2xl transition hover:bg-black"
          >
            <div>
              <p className="text-sm text-gray-300">
                Sepetiniz
              </p>

              <p className="font-black">
                {totalItems} ürün
              </p>
            </div>

            <div className="text-right">
              <p className="text-lg font-black">
                {formatPrice(totalPrice)} TL
              </p>

              <p className="text-xs text-gray-300">
                Sepete Git →
              </p>
            </div>
          </Link>
        </div>
      )}

      {/* FOOTER */}
      <footer className="mt-10 bg-gray-900 px-4 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h2 className="text-2xl font-black">
                EKSİK GEDİK
              </h2>

              <p className="mt-2 text-gray-400">
                Evinde eksik ne varsa, bizde var.
              </p>
            </div>

            <div>
              <h3 className="font-black">
                Hızlı Menü
              </h3>

              <div className="mt-3 space-y-2 text-sm text-gray-400">
                <Link
                  href="/"
                  className="block hover:text-white"
                >
                  Ana Sayfa
                </Link>

                <Link
                  href="/sepet"
                  className="block hover:text-white"
                >
                  Sepet
                </Link>

                {loggedIn ? (
                  <Link
                    href="/hesabim"
                    className="block hover:text-white"
                  >
                    Hesabım
                  </Link>
                ) : (
                  <Link
                    href="/giris"
                    className="block hover:text-white"
                  >
                    Giriş Yap
                  </Link>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-black">
                Kategoriler
              </h3>

              <div className="mt-3 space-y-2 text-sm text-gray-400">
                {categories.slice(0, 4).map(
                  (category) => (
                    <button
                      key={category.name}
                      type="button"
                      onClick={() =>
                        setSelectedCategory(
                          category.name
                        )
                      }
                      className="block hover:text-white"
                    >
                      {category.name}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-700 pt-6 text-sm text-gray-500">
            © 2026 Eksik Gedik. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>
    </main>
  );
}