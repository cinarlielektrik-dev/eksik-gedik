"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function SepetPage() {
  const {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* HEADER */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">
          <Link href="/">
            <h1 className="text-2xl font-black text-purple-700">
              EKSİK GEDİK
            </h1>

            <p className="text-xs text-gray-500">
              Aradığın ne varsa burada.
            </p>
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-gray-200 px-4 py-3 font-bold transition hover:bg-gray-100"
          >
            ← Alışverişe Dön
          </Link>
        </div>
      </header>

      {/* PAGE */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8">
          <p className="text-sm font-bold text-purple-700">
            SEPET
          </p>

          <h2 className="mt-1 text-3xl font-black">
            Alışveriş Sepetim
          </h2>

          <p className="mt-2 text-gray-500">
            {totalItems} ürün sepetinizde.
          </p>
        </div>

        {/* EMPTY CART */}
        {cart.length === 0 ? (
          <div className="flex min-h-[50vh] items-center justify-center">
            <div className="w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-sm">
              <div className="text-7xl">🛒</div>

              <h3 className="mt-5 text-2xl font-black">
                Sepetiniz boş
              </h3>

              <p className="mt-3 leading-6 text-gray-500">
                Henüz sepetinize ürün eklemediniz.
                Alışverişe başlayarak ürünleri sepetinize
                ekleyebilirsiniz.
              </p>

              <Link
                href="/"
                className="mt-7 inline-block rounded-xl bg-purple-700 px-7 py-4 font-black text-white transition hover:bg-purple-800"
              >
                Alışverişe Başla
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            {/* PRODUCTS */}
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white p-5 shadow-sm"
                >
                  <div className="flex gap-4">
                    {/* IMAGE / EMOJI */}
                    <Link
                      href={`/products/${item.id}`}
                      className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-5xl transition hover:bg-gray-200"
                    >
                      {item.emoji}
                    </Link>

                    {/* INFO */}
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/products/${item.id}`}
                        className="font-black hover:text-purple-700"
                      >
                        {item.name}
                      </Link>

                      <p className="mt-1 text-sm text-gray-500">
                        Birim fiyat
                      </p>

                      <p className="mt-1 font-bold text-purple-700">
                        {item.price
                          .toFixed(2)
                          .replace(".", ",")}{" "}
                        TL
                      </p>

                      {/* CONTROLS */}
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <div className="flex items-center rounded-xl border border-gray-200">
                          <button
                            type="button"
                            onClick={() =>
                              decreaseQuantity(item.id)
                            }
                            className="flex h-10 w-10 items-center justify-center text-lg font-black transition hover:bg-gray-100"
                          >
                            −
                          </button>

                          <span className="flex h-10 min-w-10 items-center justify-center border-x border-gray-200 px-3 font-black">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                id: item.id,
                                name: item.name,
                                price: item.price,
                                emoji: item.emoji,
                              })
                            }
                            className="flex h-10 w-10 items-center justify-center text-lg font-black transition hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.id)
                          }
                          className="text-sm font-bold text-red-500 transition hover:text-red-700"
                        >
                          🗑️ Kaldır
                        </button>
                      </div>
                    </div>

                    {/* TOTAL */}
                    <div className="text-right">
                      <p className="text-xs font-bold text-gray-400">
                        TOPLAM
                      </p>

                      <p className="mt-2 text-lg font-black">
                        {(item.price * item.quantity)
                          .toFixed(2)
                          .replace(".", ",")}{" "}
                        TL
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <Link
                href="/"
                className="inline-block rounded-xl border border-gray-200 bg-white px-5 py-3 font-bold transition hover:bg-gray-100"
              >
                ← Alışverişe Devam Et
              </Link>
            </div>

            {/* SUMMARY */}
            <aside className="h-fit lg:sticky lg:top-6">
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="text-xl font-black">
                  Sipariş Özeti
                </h3>

                <div className="mt-6 space-y-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Ürünler</span>

                    <span className="font-bold">
                      {totalItems} adet
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Ara Toplam</span>

                    <span className="font-bold">
                      {totalPrice
                        .toFixed(2)
                        .replace(".", ",")}{" "}
                      TL
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Teslimat</span>

                    <span className="font-bold text-green-600">
                      Ücretsiz
                    </span>
                  </div>

                  <div className="border-t pt-5">
                    <div className="flex items-center justify-between">
                      <span className="font-black">
                        Toplam
                      </span>

                      <span className="text-2xl font-black text-purple-700">
                        {totalPrice
                          .toFixed(2)
                          .replace(".", ",")}{" "}
                        TL
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/siparis"
                  className="mt-6 block w-full rounded-2xl bg-purple-700 py-4 text-center font-black text-white transition hover:bg-purple-800"
                >
                  Siparişe Devam Et →
                </Link>

                <div className="mt-5 rounded-2xl bg-green-50 p-4">
                  <p className="text-sm font-bold text-green-700">
                    🚚 Ücretsiz Teslimat
                  </p>

                  <p className="mt-1 text-xs leading-5 text-green-600">
                    Siparişiniz adresinize güvenli şekilde
                    teslim edilir.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="mt-12 bg-gray-900 px-4 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-black">
            EKSİK GEDİK
          </h2>

          <p className="mt-2 text-gray-400">
            Evinde eksik ne varsa, bizde var.
          </p>

          <div className="mt-8 border-t border-gray-700 pt-6 text-sm text-gray-500">
            © 2026 Eksik Gedik. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>
    </main>
  );
}