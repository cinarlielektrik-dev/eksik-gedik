"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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

const STORAGE_KEY = "eksikgedik_addresses";
const LOGIN_KEY = "eksikgedik_logged_in";

export default function AdreslerimPage() {
  const router = useRouter();

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const [error, setError] = useState("");

  // --------------------------------------------------
  // ADRESLERİ YÜKLE
  // --------------------------------------------------
  useEffect(() => {
    const loggedIn = localStorage.getItem(LOGIN_KEY);

    if (loggedIn !== "true") {
      router.push("/giris");
      return;
    }

    const savedAddresses = localStorage.getItem(STORAGE_KEY);

    if (savedAddresses) {
      try {
        const parsed: unknown = JSON.parse(savedAddresses);

        if (Array.isArray(parsed)) {
          setAddresses(parsed as Address[]);
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    setLoaded(true);
  }, [router]);

  // --------------------------------------------------
  // FORMU TEMİZLE
  // --------------------------------------------------
  const resetForm = () => {
    setTitle("");
    setName("");
    setPhone("");
    setCity("");
    setDistrict("");
    setNeighborhood("");
    setAddress("");
    setPostalCode("");
    setError("");
  };

  // --------------------------------------------------
  // ADRESLERİ KAYDET
  // --------------------------------------------------
  const saveAddresses = (updatedAddresses: Address[]) => {
    setAddresses(updatedAddresses);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedAddresses)
    );
  };

  // --------------------------------------------------
  // ADRES EKLE
  // --------------------------------------------------
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    const cleanTitle = title.trim();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanCity = city.trim();
    const cleanDistrict = district.trim();
    const cleanNeighborhood = neighborhood.trim();
    const cleanAddress = address.trim();
    const cleanPostalCode = postalCode.trim();

    if (
      !cleanTitle ||
      !cleanName ||
      !cleanPhone ||
      !cleanCity ||
      !cleanDistrict ||
      !cleanNeighborhood ||
      !cleanAddress
    ) {
      setError(
        "Lütfen yıldız (*) bulunan alanların tamamını doldurun."
      );
      return;
    }

    const phoneDigits = cleanPhone.replace(/\D/g, "");

    if (phoneDigits.length < 10) {
      setError("Lütfen geçerli bir telefon numarası girin.");
      return;
    }

    if (
      cleanPostalCode &&
      !/^\d{5}$/.test(cleanPostalCode)
    ) {
      setError("Posta kodu 5 haneli olmalıdır.");
      return;
    }

    const newAddress: Address = {
      id: Date.now(),
      title: cleanTitle,
      name: cleanName,
      phone: cleanPhone,
      city: cleanCity,
      district: cleanDistrict,
      neighborhood: cleanNeighborhood,
      address: cleanAddress,
      postalCode: cleanPostalCode,
    };

    const updatedAddresses = [
      ...addresses,
      newAddress,
    ];

    saveAddresses(updatedAddresses);

    resetForm();
    setShowForm(false);
  };

  // --------------------------------------------------
  // ADRES SİL
  // --------------------------------------------------
  const deleteAddress = (id: number) => {
    const confirmed = window.confirm(
      "Bu adresi silmek istediğinize emin misiniz?"
    );

    if (!confirmed) {
      return;
    }

    const updatedAddresses = addresses.filter(
      (item) => item.id !== id
    );

    saveAddresses(updatedAddresses);
  };

  // --------------------------------------------------
  // YÜKLENİYOR
  // --------------------------------------------------
  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-4xl">⏳</div>

          <p className="mt-3 font-semibold text-gray-500">
            Adresleriniz yükleniyor...
          </p>
        </div>
      </main>
    );
  }

  // --------------------------------------------------
  // SAYFA
  // --------------------------------------------------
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

          <div className="flex gap-2">
            <Link
              href="/hesabim"
              className="rounded-xl border px-4 py-3 font-bold transition hover:bg-gray-100"
            >
              ← Hesabım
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
      <section className="mx-auto max-w-5xl px-4 py-8">
        {/* TITLE */}
        <div className="mb-8">
          <p className="text-sm font-bold text-purple-700">
            HESABIM
          </p>

          <h2 className="mt-1 text-3xl font-black">
            Adreslerim
          </h2>

          <p className="mt-2 text-gray-500">
            Siparişlerinizin teslim edileceği adresleri
            buradan yönetebilirsiniz.
          </p>
        </div>

        {/* ADD BUTTON */}
        {!showForm && (
          <button
            type="button"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="mb-6 w-full rounded-2xl bg-purple-700 p-5 text-left font-bold text-white shadow-sm transition hover:bg-purple-800"
          >
            <span className="text-2xl">+</span>

            <span className="ml-3">
              Yeni Adres Ekle
            </span>
          </button>
        )}

        {/* FORM */}
        {showForm && (
          <div className="mb-8 rounded-3xl bg-white p-6 shadow-sm md:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black">
                  Yeni Adres
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Teslimat bilgilerinizi girin.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
                className="rounded-lg px-3 py-2 text-xl text-gray-400 transition hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            {/* ERROR */}
            {error && (
              <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600">
                ⚠️ {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-5"
            >
              {/* TITLE */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Adres Başlığı *
                </label>

                <input
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  placeholder="Örn: Ev, İş, Annem"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              {/* NAME + PHONE */}
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Ad Soyad *
                  </label>

                  <input
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    placeholder="Ad Soyad"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Telefon *
                  </label>

                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    placeholder="05XX XXX XX XX"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* CITY + DISTRICT */}
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold">
                    İl *
                  </label>

                  <input
                    value={city}
                    onChange={(e) =>
                      setCity(e.target.value)
                    }
                    placeholder="İstanbul"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    İlçe *
                  </label>

                  <input
                    value={district}
                    onChange={(e) =>
                      setDistrict(e.target.value)
                    }
                    placeholder="Kadıköy"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* NEIGHBORHOOD + POSTAL */}
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Mahalle *
                  </label>

                  <input
                    value={neighborhood}
                    onChange={(e) =>
                      setNeighborhood(e.target.value)
                    }
                    placeholder="Mahalle adı"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Posta Kodu
                  </label>

                  <input
                    value={postalCode}
                    onChange={(e) =>
                      setPostalCode(e.target.value)
                    }
                    placeholder="34000"
                    inputMode="numeric"
                    maxLength={5}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* ADDRESS */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Açık Adres *
                </label>

                <textarea
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  placeholder="Cadde, sokak, bina no, daire no..."
                  rows={4}
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              {/* BUTTONS */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-purple-700 py-4 font-black text-white transition hover:bg-purple-800"
                >
                  Adresi Kaydet
                </button>

                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                  className="rounded-xl border border-gray-200 px-6 py-4 font-bold transition hover:bg-gray-100"
                >
                  Vazgeç
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ADDRESS LIST */}
        <div>
          <h3 className="mb-4 text-xl font-black">
            Kayıtlı Adresler
          </h3>

          {addresses.length === 0 ? (
            <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
              <div className="text-6xl">🏠</div>

              <h4 className="mt-5 text-xl font-black">
                Henüz adresiniz yok
              </h4>

              <p className="mt-2 text-gray-500">
                Sipariş verebilmek için bir teslimat adresi
                ekleyin.
              </p>

              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowForm(true);
                }}
                className="mt-6 rounded-xl bg-purple-700 px-6 py-3 font-bold text-white transition hover:bg-purple-800"
              >
                + İlk Adresimi Ekle
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {addresses.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  {/* ADDRESS HEADER */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 text-xl">
                        📍
                      </div>

                      <div>
                        <h4 className="font-black">
                          {item.title}
                        </h4>

                        <p className="text-xs text-gray-500">
                          Teslimat adresi
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        deleteAddress(item.id)
                      }
                      className="rounded-lg px-3 py-2 text-sm font-bold text-red-500 transition hover:bg-red-50"
                    >
                      Sil
                    </button>
                  </div>

                  {/* ADDRESS DETAILS */}
                  <div className="mt-5 space-y-2 text-sm">
                    <p className="font-bold">
                      {item.name}
                    </p>

                    <p className="text-gray-600">
                      📞 {item.phone}
                    </p>

                    <p className="text-gray-600">
                      {item.neighborhood},{" "}
                      {item.district},{" "}
                      {item.city}
                    </p>

                    <p className="leading-6 text-gray-600">
                      {item.address}
                    </p>

                    {item.postalCode && (
                      <p className="text-gray-500">
                        Posta Kodu: {item.postalCode}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-10 bg-gray-900 px-4 py-10 text-white">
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