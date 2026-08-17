"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CartItem,
  useCart,
} from "../context/CartContext";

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
  items: CartItem[];
  address: Address;
};

export default function SiparisPage() {
  const router = useRouter();

  const {
    cart,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();

  const [addresses, setAddresses] =
    useState<Address[]>([]);

  const [selectedAddress, setSelectedAddress] =
    useState<number | null>(null);

  const [loaded, setLoaded] =
    useState(false);

  const [creatingOrder, setCreatingOrder] =
    useState(false);

  /*
   * SAYFA AÇILDIĞINDA
   */
  useEffect(() => {
    const loggedIn = localStorage.getItem(
      "eksikgedik_logged_in"
    );

    if (loggedIn !== "true") {
      router.push("/giris");
      return;
    }

    const savedAddresses =
      localStorage.getItem(
        "eksikgedik_addresses"
      );

    if (savedAddresses) {
      try {
        const parsed: Address[] =
          JSON.parse(savedAddresses);

        if (Array.isArray(parsed)) {
          setAddresses(parsed);

          if (parsed.length > 0) {
            setSelectedAddress(
              parsed[0].id
            );
          }
        }
      } catch {
        localStorage.removeItem(
          "eksikgedik_addresses"
        );
      }
    }

    setLoaded(true);
  }, [router]);

  /*
   * SİPARİŞ OLUŞTUR
   */
  const handleCreateOrder = () => {
    if (creatingOrder) {
      return;
    }

    if (totalItems <= 0 || cart.length === 0) {
      alert("Sepetiniz boş.");
      router.push("/");
      return;
    }

    if (selectedAddress === null) {
      alert(
        "Lütfen teslimat adresi seçin."
      );
      return;
    }

    const selected =
      addresses.find(
        (item) =>
          item.id === selectedAddress
      );

    if (!selected) {
      alert(
        "Teslimat adresi bulunamadı."
      );
      return;
    }

    setCreatingOrder(true);

    /*
     * Sipariş oluşturulurken sepetin
     * kopyasını kaydediyoruz.
     */
    const orderItems: CartItem[] =
      cart.map((item) => ({
        ...item,
      }));

    const newOrder: Order = {
      id: `EG-${Date.now()}`,
      date: new Date().toLocaleString(
        "tr-TR"
      ),
      status: "Hazırlanıyor",
      totalItems,
      totalPrice,
      items: orderItems,
      address: {
        ...selected,
      },
    };

    /*
     * MEVCUT SİPARİŞLERİ AL
     */
    const savedOrders =
      localStorage.getItem(
        "eksikgedik_orders"
      );

    let orders: Order[] = [];

    if (savedOrders) {
      try {
        const parsed: unknown =
          JSON.parse(savedOrders);

        if (Array.isArray(parsed)) {
          orders = parsed;
        }
      } catch {
        orders = [];
      }
    }

    /*
     * YENİ SİPARİŞİ EN ÜSTE EKLE
     */
    orders.unshift(newOrder);

    /*
     * SİPARİŞLERİ KAYDET
     */
    localStorage.setItem(
      "eksikgedik_orders",
      JSON.stringify(orders)
    );

    /*
     * SEPETİ TEMİZLE
     */
    clearCart();

    /*
     * BAŞARILI SAYFASINA GİT
     */
    setTimeout(() => {
      router.push(
        `/siparis-basarili?id=${encodeURIComponent(
          newOrder.id
        )}`
      );
    }, 500);
  };

  /*
   * SAYFA YÜKLENİYOR
   */
  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-5xl">
            ⏳
          </div>

          <p className="mt-4 font-bold text-gray-500">
            Sipariş sayfası yükleniyor...
          </p>
        </div>
      </main>
    );
  }

  /*
   * SEPET BOŞ
   */
  if (
    totalItems <= 0 ||
    cart.length === 0
  ) {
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

            <p className="mt-3 text-gray-500">
              Sipariş verebilmek için önce
              ürünleri sepetinize ekleyin.
            </p>

            <Link
              href="/"
              className="mt-7 inline-block rounded-xl bg-purple-700 px-6 py-3 font-bold text-white transition hover:bg-purple-800"
            >
              Alışverişe Başla
            </Link>
          </div>
        </section>
      </main>
    );
  }

  /*
   * ANA SİPARİŞ SAYFASI
   */
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* HEADER */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5">
          <Link href="/">
            <h1 className="text-2xl font-black text-purple-700">
              EKSİK GEDİK
            </h1>

            <p className="text-xs text-gray-500">
              Aradığın ne varsa burada.
            </p>
          </Link>

          <Link
            href="/cart"
            className="rounded-xl border border-gray-200 px-4 py-3 font-bold transition hover:bg-gray-100"
          >
            ← Sepete Dön
          </Link>
        </div>
      </header>

      {/* STEPS */}
      <div className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-3 px-4 py-5 text-sm">
          <div className="flex items-center gap-2 font-bold text-green-600">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
              ✓
            </span>

            Sepet
          </div>

          <div className="h-px w-12 bg-gray-200" />

          <div className="flex items-center gap-2 font-bold text-purple-700">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-700 text-white">
              2
            </span>

            Adres
          </div>

          <div className="h-px w-12 bg-gray-200" />

          <div className="flex items-center gap-2 text-gray-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">
              3
            </span>

            Sipariş
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* LEFT */}
          <div className="space-y-6">
            {/* ADDRESS */}
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-purple-700">
                    TESLİMAT
                  </p>

                  <h2 className="mt-1 text-2xl font-black">
                    Teslimat Adresi
                  </h2>
                </div>

                <div className="text-3xl">
                  📍
                </div>
              </div>

              {addresses.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-gray-200 p-8 text-center">
                  <div className="text-5xl">
                    🏠
                  </div>

                  <h3 className="mt-4 font-black">
                    Teslimat adresiniz yok
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Siparişe devam etmek için
                    bir adres eklemeniz
                    gerekiyor.
                  </p>

                  <Link
                    href="/adreslerim"
                    className="mt-5 inline-block rounded-xl bg-purple-700 px-6 py-3 font-bold text-white transition hover:bg-purple-800"
                  >
                    + Adres Ekle
                  </Link>
                </div>
              ) : (
                <div className="mt-6 space-y-3">
                  {addresses.map(
                    (item) => {
                      const selected =
                        selectedAddress ===
                        item.id;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setSelectedAddress(
                              item.id
                            )
                          }
                          className={`w-full rounded-2xl border-2 p-5 text-left transition ${
                            selected
                              ? "border-purple-700 bg-purple-50"
                              : "border-gray-100 bg-white hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <div
                              className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                                selected
                                  ? "border-purple-700 bg-purple-700 text-white"
                                  : "border-gray-300"
                              }`}
                            >
                              {selected &&
                                "✓"}
                            </div>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-black">
                                  {
                                    item.title
                                  }
                                </h3>

                                {selected && (
                                  <span className="rounded-full bg-purple-700 px-2 py-1 text-[10px] font-bold text-white">
                                    SEÇİLİ
                                  </span>
                                )}
                              </div>

                              <p className="mt-2 font-semibold">
                                {
                                  item.name
                                }
                              </p>

                              <p className="mt-1 text-sm text-gray-600">
                                {
                                  item.phone
                                }
                              </p>

                              <p className="mt-2 text-sm leading-6 text-gray-600">
                                {
                                  item.neighborhood
                                }
                                ,{" "}
                                {
                                  item.district
                                }
                                ,{" "}
                                {item.city}
                                <br />
                                {
                                  item.address
                                }

                                {item.postalCode && (
                                  <>
                                    <br />
                                    {
                                      item.postalCode
                                    }
                                  </>
                                )}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    }
                  )}
                </div>
              )}
            </div>

            {/* DELIVERY */}
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-purple-700">
                TESLİMAT SEÇENEĞİ
              </p>

              <h2 className="mt-1 text-2xl font-black">
                Teslimat Yöntemi
              </h2>

              <div className="mt-6 rounded-2xl border-2 border-purple-700 bg-purple-50 p-5">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">
                    🚚
                  </div>

                  <div>
                    <h3 className="font-black">
                      Standart Teslimat
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Siparişiniz hazırlanıp
                      adresinize teslim
                      edilecektir.
                    </p>
                  </div>

                  <div className="ml-auto whitespace-nowrap font-black">
                    Ücretsiz
                  </div>
                </div>
              </div>
            </div>

            {/* ORDER ITEMS */}
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-purple-700">
                SİPARİŞ
              </p>

              <h2 className="mt-1 text-2xl font-black">
                Ürünleriniz
              </h2>

              <div className="mt-6 space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-0"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-3xl">
                      {item.emoji}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-black">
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
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <aside className="h-fit lg:sticky lg:top-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black">
                Sipariş Özeti
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>
                    Ürünler
                  </span>

                  <span className="font-bold">
                    {totalItems} adet
                  </span>
                </div>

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

                <div className="flex justify-between text-gray-600">
                  <span>
                    Teslimat
                  </span>

                  <span className="font-bold text-green-600">
                    Ücretsiz
                  </span>
                </div>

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

              <button
                type="button"
                onClick={
                  handleCreateOrder
                }
                disabled={
                  addresses.length === 0 ||
                  selectedAddress === null ||
                  creatingOrder
                }
                className="mt-6 w-full rounded-2xl bg-purple-700 py-4 font-black text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                {creatingOrder
                  ? "Sipariş Oluşturuluyor..."
                  : "Siparişi Oluştur →"}
              </button>

              <div className="mt-4 rounded-2xl bg-green-50 p-4">
                <p className="text-sm font-bold text-green-700">
                  🔒 Güvenli Sipariş
                </p>

                <p className="mt-1 text-xs leading-5 text-green-600">
                  Sipariş bilgileriniz güvenli
                  şekilde kaydedilecektir.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}