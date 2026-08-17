"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <main className="min-h-screen bg-gray-50">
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
            className="rounded-xl border border-gray-200 px-4 py-3 font-bold hover:bg-gray-100"
          >
            ← Alışverişe Dön
          </Link>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8">
          <p className="text-sm font-bold text-purple-700">
            SEPET
          </p>

          <h2 className="mt-1 text-3xl font-black">
            Sepetim
          </h2>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
            <div className="text-7xl">🛒</div>

            <h2 className="mt-5 text-2xl font-black">
              Sepetiniz boş
            </h2>

            <p className="mt-3 text-gray-500">
              Alışverişe başlayarak ürünleri sepetinize
              ekleyebilirsiniz.
            </p>

            <Link
              href="/"
              className="mt-7 inline-block rounded-xl bg-purple-700 px-7 py-4 font-black text-white hover:bg-purple-800"
            >
              Alışverişe Başla
            </Link>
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
                    <Link
                      href={`/products/${item.id}`}
                      className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-5xl"
                    >
                      {item.emoji}
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/products/${item.id}`}
                        className="font-black hover:text-purple-700"
                      >
                        {item.name}
                      </Link>

                      <p className="mt-2 font-bold text-purple-700">
                        {item.price
                          .toFixed(2)
                          .replace(".", ",")}{" "}
                        TL
                      </p>

                      <div className="mt-4 flex items-center gap-3">
                        <div className="flex items-center rounded-xl border">
                          <button
                            type="button"
                            onClick={() =>
                              decreaseQuantity(item.id)
                            }
                            className="h-10 w-10 font-black hover:bg-gray-100"
                          >
                            −
                          </button>

                          <span className="flex h-10 min-w-10 items-center justify-center border-x px-3 font-black">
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
                            className="h-10 w-10 font-black hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.id)
                          }
                          className="text-sm font-bold text-red-500 hover:text-red-700"
                        >
                          🗑️ Kaldır
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xs font-bold text-gray-400">
                        TOPLAM
                      </p>

                      <p className="mt-2 font-black">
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
                className="inline-block rounded-xl border bg-white px-5 py-3 font-bold hover:bg-gray-100"
              >
                ← Alışverişe Devam Et
              </Link>
            </div>

            {/* SUMMARY */}
            <aside className="h-fit">
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h2 className="text-xl font-black">
                  Sipariş Özeti
                </h2>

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
                    <div className="flex justify-between">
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
                  href="/checkout"
                  className="mt-6 block rounded-2xl bg-purple-700 py-4 text-center font-black text-white hover:bg-purple-800"
                >
                  Ödemeye Geç →
                </Link>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}