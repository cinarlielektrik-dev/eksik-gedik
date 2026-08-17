"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const {
    cart,
    totalItems,
    totalPrice,
  } = useCart();

  /*
   * SEPET BOŞSA
   */
  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50">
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
              Alışveriş
            </Link>
          </div>
        </header>

        <section className="flex min-h-[70vh] items-center justify-center px-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-sm">
            <div className="text-7xl">
              🛒
            </div>

            <h2 className="mt-5 text-2xl font-black">
              Sepetiniz boş
            </h2>

            <p className="mt-2 text-gray-500">
              Sipariş verebilmek için önce
              sepetinize ürün ekleyin.
            </p>

            <Link
              href="/"
              className="mt-7 inline-block rounded-xl bg-purple-700 px-7 py-4 font-black text-white hover:bg-purple-800"
            >
              Alışverişe Başla
            </Link>
          </div>
        </section>
      </main>
    );
  }

  /*
   * CHECKOUT
   */
  return (
    <main className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5">
          <Link href="/">
            <h1 className="text-2xl font-black text-purple-700">
              EKSİK GEDİK
            </h1>

            <p className="hidden text-xs text-gray-500 sm:block">
              Aradığın ne varsa burada.
            </p>
          </Link>

          <Link
            href="/cart"
            className="rounded-xl border border-gray-200 px-4 py-3 font-bold hover:bg-gray-100"
          >
            ← Sepete Dön
          </Link>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        {/* TITLE */}
        <div className="mb-8">
          <p className="text-sm font-bold text-purple-700">
            CHECKOUT
          </p>

          <h2 className="mt-1 text-3xl font-black">
            Siparişi Tamamla
          </h2>

          <p className="mt-2 text-gray-500">
            Sipariş bilgilerinizi kontrol edin.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* PRODUCTS */}
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black">
                Ürünler
              </h3>

              <span className="rounded-full bg-purple-50 px-3 py-1 text-sm font-bold text-purple-700">
                {totalItems} ürün
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {cart.map((item) => {
                const itemTotal =
                  item.price *
                  item.quantity;

                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-0"
                  >
                    {/* EMOJI */}
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-3xl">
                      {item.emoji}
                    </div>

                    {/* INFO */}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-black">
                        {item.name}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        {item.quantity} adet ×{" "}
                        {item.price
                          .toFixed(2)
                          .replace(
                            ".",
                            ","
                          )}{" "}
                        TL
                      </p>
                    </div>

                    {/* TOTAL */}
                    <p className="shrink-0 font-black">
                      {itemTotal
                        .toFixed(2)
                        .replace(
                          ".",
                          ","
                        )}{" "}
                      TL
                    </p>
                  </div>
                );
              })}
            </div>

            {/* BACK TO CART */}
            <Link
              href="/cart"
              className="mt-6 block rounded-xl border border-gray-200 py-3 text-center font-bold hover:bg-gray-50"
            >
              ← Sepeti Düzenle
            </Link>
          </div>

          {/* SUMMARY */}
          <aside className="h-fit">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-black">
                Sipariş Özeti
              </h3>

              <div className="mt-6 space-y-4">
                {/* PRODUCT COUNT */}
                <div className="flex justify-between text-gray-600">
                  <span>
                    Ürün Sayısı
                  </span>

                  <span className="font-bold">
                    {totalItems}
                  </span>
                </div>

                {/* SUBTOTAL */}
                <div className="flex justify-between text-gray-600">
                  <span>
                    Ara Toplam
                  </span>

                  <span className="font-bold">
                    {totalPrice
                      .toFixed(2)
                      .replace(
                        ".",
                        ","
                      )}{" "}
                    TL
                  </span>
                </div>

                {/* SHIPPING */}
                <div className="flex justify-between text-gray-600">
                  <span>
                    Teslimat
                  </span>

                  <span className="font-bold text-green-600">
                    Ücretsiz
                  </span>
                </div>

                {/* TOTAL */}
                <div className="border-t pt-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-black">
                      Toplam
                    </span>

                    <span className="text-2xl font-black text-purple-700">
                      {totalPrice
                        .toFixed(2)
                        .replace(
                          ".",
                          ","
                        )}{" "}
                      TL
                    </span>
                  </div>
                </div>
              </div>

              {/* NEXT STEP */}
              <Link
                href="/siparis"
                className="mt-6 block rounded-2xl bg-purple-700 py-4 text-center font-black text-white hover:bg-purple-800"
              >
                Teslimat Bilgilerine Geç →
              </Link>

              {/* PAYMENT INFO */}
              <div className="mt-4 rounded-2xl bg-yellow-50 p-4">
                <p className="text-sm font-bold text-yellow-700">
                  💳 Ödeme sistemi
                </p>

                <p className="mt-1 text-xs leading-5 text-yellow-600">
                  Gerçek ödeme altyapısını
                  sonraki aşamada
                  bağlayacağız.
                </p>
              </div>

              {/* SECURITY */}
              <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                <span>🔒</span>

                <span>
                  Güvenli sipariş süreci
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}