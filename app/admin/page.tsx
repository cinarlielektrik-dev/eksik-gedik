"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { products } from "@/lib/products";

type Address = {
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

type Order = {
  id: string;
  date: string;
  status: string;
  totalItems: number;
  totalPrice: number;
  address: Address;
};

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedOrders = localStorage.getItem(
      "eksikgedik_orders"
    );

    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch {
        setOrders([]);
      }
    }

    setLoaded(true);
  }, []);

  const totalSales = orders.reduce(
    (total, order) => total + order.totalPrice,
    0
  );

  const totalProductsSold = orders.reduce(
    (total, order) => total + order.totalItems,
    0
  );

  const pendingOrders = orders.filter(
    (order) => order.status === "Hazırlanıyor"
  ).length;

  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="text-4xl">⏳</div>

          <p className="mt-3 font-semibold text-gray-500">
            Admin paneli yükleniyor...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* HEADER */}
      <header className="border-b bg-gray-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">
          <div>
            <Link href="/">
              <h1 className="text-2xl font-black">
                EKSİK GEDİK
              </h1>
            </Link>

            <p className="mt-1 text-xs text-gray-400">
              Yönetim Paneli
            </p>
          </div>

          <Link
            href="/"
            className="rounded-xl border border-gray-700 px-4 py-3 text-sm font-bold transition hover:bg-gray-800"
          >
            Siteye Git →
          </Link>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <p className="text-sm font-bold text-purple-700">
            YÖNETİM PANELİ
          </p>

          <h2 className="mt-1 text-3xl font-black">
            Dashboard
          </h2>

          <p className="mt-2 text-gray-500">
            Mağazanızın genel durumunu buradan takip
            edebilirsiniz.
          </p>
        </div>

        {/* STATS */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-gray-500">
                Toplam Ürün
              </p>

              <span className="text-2xl">📦</span>
            </div>

            <p className="mt-4 text-3xl font-black">
              {products.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-gray-500">
                Sipariş
              </p>

              <span className="text-2xl">🛒</span>
            </div>

            <p className="mt-4 text-3xl font-black">
              {orders.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-gray-500">
                Bekleyen Sipariş
              </p>

              <span className="text-2xl">⏳</span>
            </div>

            <p className="mt-4 text-3xl font-black">
              {pendingOrders}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-gray-500">
                Toplam Satış
              </p>

              <span className="text-2xl">💰</span>
            </div>

            <p className="mt-4 text-3xl font-black text-purple-700">
              {totalSales
                .toFixed(2)
                .replace(".", ",")}{" "}
              TL
            </p>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Link
            href="/admin/urunler"
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="text-4xl">📦</div>

            <h3 className="mt-4 text-xl font-black">
              Ürünler
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Ürünleri görüntüle, düzenle ve yönet.
            </p>

            <p className="mt-5 font-bold text-purple-700">
              Ürünleri Yönet →
            </p>
          </Link>

          <Link
            href="/admin/siparisler"
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="text-4xl">🛒</div>

            <h3 className="mt-4 text-xl font-black">
              Siparişler
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Gelen siparişleri görüntüle ve durumlarını
              yönet.
            </p>

            <p className="mt-5 font-bold text-purple-700">
              Siparişleri Yönet →
            </p>
          </Link>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="text-4xl">👥</div>

            <h3 className="mt-4 text-xl font-black">
              Müşteriler
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Müşteri yönetimi sonraki aşamada
              eklenecek.
            </p>

            <p className="mt-5 font-bold text-gray-400">
              Yakında
            </p>
          </div>
        </div>

        {/* ORDERS */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black">
                Son Siparişler
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                En son oluşturulan siparişler.
              </p>
            </div>

            <Link
              href="/admin/siparisler"
              className="font-bold text-purple-700"
            >
              Tümünü Gör →
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-gray-200 p-8 text-center">
              <div className="text-5xl">📦</div>

              <p className="mt-4 font-bold">
                Henüz sipariş yok.
              </p>
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead>
                  <tr className="border-b text-xs uppercase text-gray-400">
                    <th className="pb-4">
                      Sipariş
                    </th>

                    <th className="pb-4">
                      Tarih
                    </th>

                    <th className="pb-4">
                      Ürün
                    </th>

                    <th className="pb-4">
                      Tutar
                    </th>

                    <th className="pb-4">
                      Durum
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {orders
                    .slice()
                    .reverse()
                    .slice(0, 5)
                    .map((order) => (
                      <tr
                        key={order.id}
                        className="border-b last:border-0"
                      >
                        <td className="py-5 font-black">
                          {order.id}
                        </td>

                        <td className="py-5 text-sm text-gray-500">
                          {order.date}
                        </td>

                        <td className="py-5">
                          {order.totalItems} adet
                        </td>

                        <td className="py-5 font-bold">
                          {order.totalPrice
                            .toFixed(2)
                            .replace(".", ",")}{" "}
                          TL
                        </td>

                        <td className="py-5">
                          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-600">
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}