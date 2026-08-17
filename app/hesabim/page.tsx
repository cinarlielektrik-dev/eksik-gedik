"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  name: string;
  email: string;
  password?: string;
};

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
  address?: Address;
};

export default function HesabimPage() {
  const router = useRouter();

  const [user, setUser] =
    useState<User | null>(null);

  const [orders, setOrders] =
    useState<Order[]>([]);

  const [loaded, setLoaded] =
    useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem(
      "eksikgedik_logged_in"
    );

    const savedUser = localStorage.getItem(
      "eksikgedik_user"
    );

    if (
      loggedIn !== "true" ||
      !savedUser
    ) {
      router.push("/giris");
      return;
    }

    try {
      const parsedUser: User =
        JSON.parse(savedUser);

      if (
        !parsedUser ||
        !parsedUser.name ||
        !parsedUser.email
      ) {
        throw new Error(
          "Geçersiz kullanıcı"
        );
      }

      setUser(parsedUser);
    } catch {
      localStorage.removeItem(
        "eksikgedik_user"
      );

      localStorage.removeItem(
        "eksikgedik_logged_in"
      );

      router.push("/giris");
      return;
    }

    const savedOrders =
      localStorage.getItem(
        "eksikgedik_orders"
      );

    if (savedOrders) {
      try {
        const parsedOrders: unknown =
          JSON.parse(savedOrders);

        if (Array.isArray(parsedOrders)) {
          const validOrders =
            parsedOrders.filter(
              (order): order is Order =>
                typeof order === "object" &&
                order !== null &&
                typeof (
                  order as Order
                ).id === "string" &&
                typeof (
                  order as Order
                ).totalPrice === "number"
            );

          setOrders(validOrders);
        } else {
          setOrders([]);
        }
      } catch {
        localStorage.removeItem(
          "eksikgedik_orders"
        );

        setOrders([]);
      }
    } else {
      setOrders([]);
    }

    setLoaded(true);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem(
      "eksikgedik_logged_in"
    );

    router.push("/");
  };

  if (!loaded || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-4xl">
            ⏳
          </div>

          <p className="mt-3 font-semibold text-gray-500">
            Hesabınız yükleniyor...
          </p>
        </div>
      </main>
    );
  }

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

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden font-semibold text-gray-600 transition hover:text-purple-700 sm:block"
            >
              Alışverişe Dön
            </Link>

            <Link
              href="/sepet"
              className="rounded-xl bg-purple-700 px-4 py-3 font-bold text-white transition hover:bg-purple-800"
            >
              🛒 Sepet
            </Link>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        {/* TITLE */}
        <div className="mb-8">
          <p className="text-sm font-bold text-purple-700">
            HESABIM
          </p>

          <h2 className="mt-1 text-3xl font-black">
            Hoş geldin, {user.name}
          </h2>

          <p className="mt-2 text-gray-500">
            Hesabınızı ve siparişlerinizi
            buradan yönetebilirsiniz.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* SIDEBAR */}
          <aside className="h-fit rounded-2xl bg-white p-3 shadow-sm">
            <div className="border-b px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-purple-100 text-2xl">
                  👤
                </div>

                <div className="min-w-0">
                  <p className="truncate font-black">
                    {user.name}
                  </p>

                  <p className="truncate text-xs text-gray-500">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            <nav className="mt-2 space-y-1">
              <a
                href="#profil"
                className="block w-full rounded-xl bg-purple-50 px-4 py-3 font-bold text-purple-700"
              >
                👤 Profilim
              </a>

              <a
                href="#siparislerim"
                className="block w-full rounded-xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                📦 Siparişlerim
              </a>

              <Link
                href="/adreslerim"
                className="block w-full rounded-xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                📍 Adreslerim
              </Link>

              <a
                href="#favorilerim"
                className="block w-full rounded-xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                ❤️ Favorilerim
              </a>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full rounded-xl px-4 py-3 text-left font-semibold text-red-500 transition hover:bg-red-50"
              >
                🚪 Çıkış Yap
              </button>
            </nav>
          </aside>

          {/* MAIN */}
          <div className="space-y-6">
            {/* PROFILE */}
            <div
              id="profil"
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black">
                    Profil Bilgileri
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Hesap bilgileriniz
                  </p>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-600">
                  Hesap Aktif
                </span>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-bold uppercase text-gray-400">
                    Ad Soyad
                  </p>

                  <p className="mt-2 font-bold">
                    {user.name}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-bold uppercase text-gray-400">
                    E-posta
                  </p>

                  <p className="mt-2 break-all font-bold">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            {/* ORDERS */}
            <div
              id="siparislerim"
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black">
                    Siparişlerim
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Verdiğiniz siparişleri
                    buradan takip edebilirsiniz.
                  </p>
                </div>

                <div className="text-3xl">
                  📦
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-gray-200 p-8 text-center">
                  <div className="text-5xl">
                    🛍️
                  </div>

                  <h4 className="mt-4 font-black">
                    Henüz siparişiniz yok
                  </h4>

                  <p className="mt-2 text-sm text-gray-500">
                    Alışverişe başlayarak ilk
                    siparişinizi oluşturabilirsiniz.
                  </p>

                  <Link
                    href="/"
                    className="mt-5 inline-block rounded-xl bg-purple-700 px-6 py-3 font-bold text-white transition hover:bg-purple-800"
                  >
                    Alışverişe Başla
                  </Link>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {orders
                    .slice()
                    .reverse()
                    .map((order) => (
                      <div
                        key={order.id}
                        className="rounded-2xl border border-gray-100 p-5"
                      >
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-black">
                                {order.id}
                              </h4>

                              <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-600">
                                {order.status ||
                                  "Hazırlanıyor"}
                              </span>
                            </div>

                            <p className="mt-2 text-sm text-gray-500">
                              {order.date ||
                                "Tarih belirtilmemiş"}
                            </p>
                          </div>

                          <div className="text-left md:text-right">
                            <p className="text-sm text-gray-500">
                              {order.totalItems || 0}{" "}
                              ürün
                            </p>

                            <p className="mt-1 text-xl font-black text-purple-700">
                              {Number(
                                order.totalPrice || 0
                              )
                                .toFixed(2)
                                .replace(
                                  ".",
                                  ","
                                )}{" "}
                              TL
                            </p>
                          </div>
                        </div>

                        {/* ADDRESS */}
                        {order.address ? (
                          <div className="mt-5 border-t pt-5">
                            <p className="text-xs font-bold uppercase text-gray-400">
                              Teslimat Adresi
                            </p>

                            <p className="mt-2 font-semibold">
                              {order.address.title}
                            </p>

                            <p className="mt-1 text-sm leading-6 text-gray-500">
                              {order.address.name}
                              <br />
                              {order.address.neighborhood},{" "}
                              {order.address.district},{" "}
                              {order.address.city}
                              <br />
                              {order.address.address}

                              {order.address
                                .postalCode && (
                                <>
                                  <br />
                                  Posta Kodu:{" "}
                                  {
                                    order.address
                                      .postalCode
                                  }
                                </>
                              )}
                            </p>
                          </div>
                        ) : (
                          <div className="mt-5 border-t pt-5">
                            <p className="text-sm text-gray-400">
                              Teslimat adresi
                              bilgisi bulunamadı.
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* ADDRESS */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black">
                    Adreslerim
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Teslimat adreslerinizi yönetin.
                  </p>
                </div>

                <div className="text-3xl">
                  📍
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/adreslerim"
                  className="inline-block rounded-xl bg-purple-700 px-6 py-3 font-bold text-white transition hover:bg-purple-800"
                >
                  Adreslerimi Yönet →
                </Link>
              </div>
            </div>

            {/* FAVORITES */}
            <div
              id="favorilerim"
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black">
                    Favorilerim
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Beğendiğiniz ürünler.
                  </p>
                </div>

                <div className="text-3xl">
                  ❤️
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-dashed border-gray-200 p-8 text-center">
                <div className="text-5xl">
                  ❤️
                </div>

                <h4 className="mt-4 font-black">
                  Favori ürününüz yok
                </h4>

                <p className="mt-2 text-sm text-gray-500">
                  Beğendiğiniz ürünleri daha sonra
                  kolayca bulmak için
                  favorilerinize ekleyebilirsiniz.
                </p>

                <Link
                  href="/"
                  className="mt-5 inline-block rounded-xl border border-purple-700 px-6 py-3 font-bold text-purple-700 transition hover:bg-purple-50"
                >
                  Ürünleri Keşfet
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 px-4 py-10 text-white">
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