"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type OrderItem = {
  id: number;
  name: string;
  price: number;
  emoji: string;
  quantity: number;
};

type Order = {
  id: string;
  date: string;
  status: string;
  totalItems: number;
  totalPrice: number;
  items: OrderItem[];
  address: {
    id: number;
    title: string;
    name: string;
    phone: string;
    city: string;
    district: string;
    neighborhood: string;
    address: string;
    postalCode: string;
  };
};

function SuccessContent() {
  const searchParams = useSearchParams();

  const [order, setOrder] =
    useState<Order | null>(null);

  const [loaded, setLoaded] =
    useState(false);

  const orderId =
    searchParams.get("id");

  useEffect(() => {
    const savedOrders =
      localStorage.getItem(
        "eksikgedik_orders"
      );

    if (!savedOrders || !orderId) {
      setLoaded(true);
      return;
    }

    try {
      const orders: Order[] =
        JSON.parse(savedOrders);

      const foundOrder = orders.find(
        (item) => item.id === orderId
      );

      if (foundOrder) {
        setOrder(foundOrder);
      }
    } catch {
      console.error(
        "Sipariş bilgileri okunamadı."
      );
    }

    setLoaded(true);
  }, [orderId]);

  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-5xl">
            ⏳
          </div>

          <p className="mt-4 font-bold text-gray-500">
            Sipariş bilgileri yükleniyor...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5">
          <Link href="/">
            <h1 className="text-2xl font-black text-purple-700">
              EKSİK GEDİK
            </h1>

            <p className="text-xs text-gray-500">
              Aradığın ne varsa burada.
            </p>
          </Link>
        </div>
      </header>

      {/* SUCCESS */}
      <section className="px-4 py-10">
        <div className="mx-auto w-full max-w-2xl">
          {/* SUCCESS CARD */}
          <div className="rounded-3xl bg-white p-8 text-center shadow-sm md:p-12">
            {/* ICON */}
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-5xl text-green-600">
              ✓
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-wide text-green-600">
              Sipariş Başarılı
            </p>

            <h2 className="mt-2 text-3xl font-black">
              Siparişiniz Alındı! 🎉
            </h2>

            <p className="mx-auto mt-4 max-w-md leading-7 text-gray-500">
              Siparişiniz başarıyla oluşturuldu.
              Siparişiniz hazırlanıp en kısa
              sürede teslimat adresinize
              gönderilecektir.
            </p>

            {/* ORDER NUMBER */}
            <div className="mt-8 rounded-2xl bg-gray-50 p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
                Sipariş Numaranız
              </p>

              <p className="mt-2 break-all text-2xl font-black text-purple-700">
                {orderId || "EG-000000"}
              </p>

              {order?.date && (
                <p className="mt-2 text-sm text-gray-400">
                  {order.date}
                </p>
              )}
            </div>

            {/* STATUS */}
            <div className="mt-6 grid gap-3 text-left sm:grid-cols-3">
              <div className="rounded-2xl bg-green-50 p-4">
                <div className="text-2xl">
                  ✓
                </div>

                <p className="mt-2 text-sm font-black text-green-700">
                  Sipariş Alındı
                </p>

                <p className="mt-1 text-xs text-green-600">
                  Siparişiniz sisteme kaydedildi.
                </p>
              </div>

              <div className="rounded-2xl bg-orange-50 p-4">
                <div className="text-2xl">
                  📦
                </div>

                <p className="mt-2 text-sm font-black text-orange-700">
                  Hazırlanıyor
                </p>

                <p className="mt-1 text-xs text-orange-600">
                  Ürünleriniz hazırlanacak.
                </p>
              </div>

              <div className="rounded-2xl bg-blue-50 p-4">
                <div className="text-2xl">
                  🚚
                </div>

                <p className="mt-2 text-sm font-black text-blue-700">
                  Teslimat
                </p>

                <p className="mt-1 text-xs text-blue-600">
                  Siparişiniz adresinize gelecek.
                </p>
              </div>
            </div>
          </div>

          {/* ORDER SUMMARY */}
          {order && (
            <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-black">
                Sipariş Özeti
              </h3>

              {/* PRODUCTS */}
              <div className="mt-5 space-y-4">
                {order.items?.map(
                  (item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-0"
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-3xl">
                        {item.emoji}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-black">
                          {item.name}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          {item.quantity} adet
                        </p>
                      </div>

                      <p className="font-black">
                        {(
                          item.price *
                          item.quantity
                        )
                          .toFixed(2)
                          .replace(
                            ".",
                            ","
                          )}{" "}
                        TL
                      </p>
                    </div>
                  )
                )}
              </div>

              {/* TOTAL */}
              <div className="mt-5 border-t pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-600">
                    Toplam
                  </span>

                  <span className="text-2xl font-black text-purple-700">
                    {order.totalPrice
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
          )}

          {/* ADDRESS */}
          {order?.address && (
            <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black">
                  Teslimat Adresi
                </h3>

                <span className="text-2xl">
                  📍
                </span>
              </div>

              <div className="mt-5 rounded-2xl bg-gray-50 p-5">
                <p className="font-black">
                  {order.address.title}
                </p>

                <p className="mt-2 font-semibold">
                  {order.address.name}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {order.address.phone}
                </p>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {order.address.neighborhood},{" "}
                  {order.address.district},{" "}
                  {order.address.city}
                  <br />
                  {order.address.address}

                  {order.address.postalCode && (
                    <>
                      <br />
                      {order.address.postalCode}
                    </>
                  )}
                </p>
              </div>
            </div>
          )}

          {/* BUTTONS */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href="/"
              className="rounded-xl bg-purple-700 px-6 py-4 text-center font-black text-white transition hover:bg-purple-800"
            >
              Alışverişe Devam Et
            </Link>

            <Link
              href="/hesabim"
              className="rounded-xl border border-gray-200 bg-white px-6 py-4 text-center font-black transition hover:bg-gray-100"
            >
              Siparişlerimi Gör
            </Link>
          </div>

          {/* WARNING IF ORDER NOT FOUND */}
          {!order && orderId && (
            <div className="mt-6 rounded-2xl bg-yellow-50 p-4 text-center">
              <p className="text-sm font-bold text-yellow-700">
                Sipariş numarası oluşturuldu.
              </p>

              <p className="mt-1 text-xs text-yellow-600">
                Sipariş detayları bu cihazda
                bulunamadı.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white px-4 py-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm text-gray-400">
            © 2026 EKSİK GEDİK
          </p>
        </div>
      </footer>
    </main>
  );
}

export default function SiparisBasariliPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="text-5xl">
              ⏳
            </div>

            <p className="mt-4 font-bold text-gray-500">
              Yükleniyor...
            </p>
          </div>
        </main>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}