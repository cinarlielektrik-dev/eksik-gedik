"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function GirisPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Lütfen e-posta ve şifrenizi girin.");
      return;
    }

    const savedUser = localStorage.getItem("eksikgedik_user");

    if (!savedUser) {
      setError(
        "Bu e-posta ile kayıt bulunamadı. Önce kayıt olun."
      );
      return;
    }

    const user = JSON.parse(savedUser);

    if (
      user.email !== email ||
      user.password !== password
    ) {
      setError("E-posta veya şifre hatalı.");
      return;
    }

    localStorage.setItem(
      "eksikgedik_logged_in",
      "true"
    );

    router.push("/");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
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
            className="font-semibold text-gray-600 hover:text-purple-700"
          >
            ← Ana Sayfa
          </Link>
        </div>
      </header>

      {/* LOGIN */}
      <section className="flex min-h-[calc(100vh-90px)] items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
            <div className="text-center">
              <div className="text-5xl">👤</div>

              <h2 className="mt-4 text-3xl font-black">
                Giriş Yap
              </h2>

              <p className="mt-2 text-gray-500">
                EKSİK GEDİK hesabınıza giriş yapın.
              </p>
            </div>

            {error && (
              <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-5"
            >
              <div>
                <label className="mb-2 block text-sm font-bold">
                  E-posta
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  placeholder="ornek@mail.com"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Şifre
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  placeholder="Şifreniz"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-purple-700 py-4 font-black text-white transition hover:bg-purple-800"
              >
                Giriş Yap
              </button>
            </form>

            <div className="my-7 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-sm text-gray-400">
                veya
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <p className="text-center text-sm text-gray-500">
              Hesabınız yok mu?
            </p>

            <Link
              href="/kayit"
              className="mt-3 block rounded-xl border border-purple-700 py-3 text-center font-bold text-purple-700 transition hover:bg-purple-50"
            >
              Yeni Hesap Oluştur
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}