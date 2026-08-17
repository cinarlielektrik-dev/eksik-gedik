"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getProducts, Product } from "@/lib/products";
import { useCart } from "../../context/CartContext";

export default function ProductDetailPage() {
  const params = useParams();

  const { addToCart, totalItems } = useCart();

  const [product, setProduct] =
    useState<Product | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [quantity, setQuantity] =
    useState(1);

  useEffect(() => {
    const id = Number(params.id);

    if (!id || Number.isNaN(id)) {
      setLoading(false);
      return;
    }

    const products = getProducts();

    const foundProduct = products.find(
      (item) => item.id === id
    );

    setProduct(foundProduct || null);
    setLoading(false);
  }, [params.id]);

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(1, current - 1)
    );
  };

  const handleAddToCart = () => {
    if (!product) {
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        emoji: product.emoji,
      });
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl">
            ⏳
          </div>

          <p className="mt-4 font-bold text-gray-500">
            Ürün yükleniyor...
          </p>
        </div>
      </main>
    );
  }

  if (!product) {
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
              href="/cart"
              className="rounded-xl bg-purple-700 px-4 py-3 font-black text-white"
            >
              🛒 Sepet ({totalItems})
            </Link>
          </div>
        </header>

        <section className="flex min-h-[70vh] items-center justify-center px-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-10 text-center shadow-sm">
            <div className="text-7xl">
              🔎
            </div>

            <h2 className="mt-5 text-2xl font-black">
              Ürün bulunamadı
            </h2>

            <p className="mt-3 text-gray-500">
              Aradığınız ürün mevcut değil veya
              kaldırılmış olabilir.
            </p>

            <Link
              href="/"
              className="mt-7 inline-block rounded-xl bg-purple-700 px-7 py-4 font-black text-white hover:bg-purple-800"
            >
              Ürünlere Dön
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const totalPrice =
    product.price * quantity;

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

          <div className="flex gap-2">
            <Link
              href="/"
              className="hidden rounded-xl border border-gray-200 px-4 py-3 font-bold hover:bg-gray-100 sm:block"
            >
              ← Alışveriş
            </Link>

            <Link
              href="/cart"
              className="rounded-xl bg-purple-700 px-4 py-3 font-black text-white hover:bg-purple-800"
            >
              🛒 Sepet ({totalItems})
            </Link>
          </div>
        </div>
      </header>

      {/* BREADCRUMB */}
      <div className="mx-auto max-w-7xl px-4 pt-6">
        <div className="text-sm text-gray-500">
          <Link
            href="/"
            className="font-bold hover:text-purple-700"
          >
            Ana Sayfa
          </Link>

          <span className="mx-2">
            /
          </span>

          <span>
            {product.category}
          </span>

          <span className="mx-2">
            /
          </span>

          <span className="font-bold text-gray-700">
            {product.name}
          </span>
        </div>
      </div>

      {/* PRODUCT */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* IMAGE */}
          <div className="flex min-h-[420px] items-center justify-center rounded-3xl bg-white shadow-sm">
            <div className="text-[180px] leading-none">
              {product.emoji}
            </div>
          </div>

          {/* INFO */}
          <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-bold text-purple-700">
              {product.category}
            </p>

            <h2 className="mt-2 text-4xl font-black leading-tight">
              {product.name}
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-500">
              {product.description}
            </p>

            {/* PRICE */}
            <div className="mt-8">
              {product.oldPrice && (
                <p className="text-lg text-gray-400 line-through">
                  {product.oldPrice
                    .toFixed(2)
                    .replace(".", ",")}{" "}
                  TL
                </p>
              )}

              <p className="mt-1 text-4xl font-black text-purple-700">
                {product.price
                  .toFixed(2)
                  .replace(".", ",")}{" "}
                TL
              </p>
            </div>

            {/* QUANTITY */}
            <div className="mt-8">
              <p className="mb-3 text-sm font-bold">
                Adet
              </p>

              <div className="flex w-fit items-center overflow-hidden rounded-xl border border-gray-200">
                <button
                  type="button"
                  onClick={
                    decreaseQuantity
                  }
                  className="h-12 w-12 text-xl font-black hover:bg-gray-100"
                >
                  −
                </button>

                <span className="flex h-12 min-w-14 items-center justify-center border-x border-gray-200 px-4 font-black">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={
                    increaseQuantity
                  }
                  className="h-12 w-12 text-xl font-black hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* TOTAL */}
            <div className="mt-6 flex items-center justify-between rounded-2xl bg-gray-50 p-4">
              <span className="font-bold text-gray-500">
                Toplam
              </span>

              <span className="text-2xl font-black">
                {totalPrice
                  .toFixed(2)
                  .replace(".", ",")}{" "}
                TL
              </span>
            </div>

            {/* ADD */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-5 w-full rounded-2xl bg-purple-700 py-5 text-lg font-black text-white hover:bg-purple-800"
            >
              🛒 Sepete Ekle
            </button>

            {/* CART LINK */}
            <Link
              href="/cart"
              className="mt-3 block w-full rounded-2xl border border-gray-200 py-4 text-center font-black hover:bg-gray-100"
            >
              Sepete Git →
            </Link>

            {/* FEATURES */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-green-50 p-4 text-center">
                <div className="text-2xl">
                  🚚
                </div>

                <p className="mt-2 text-xs font-black text-green-700">
                  Hızlı Teslimat
                </p>
              </div>

              <div className="rounded-2xl bg-blue-50 p-4 text-center">
                <div className="text-2xl">
                  🔒
                </div>

                <p className="mt-2 text-xs font-black text-blue-700">
                  Güvenli Alışveriş
                </p>
              </div>

              <div className="rounded-2xl bg-purple-50 p-4 text-center">
                <div className="text-2xl">
                  ✓
                </div>

                <p className="mt-2 text-xs font-black text-purple-700">
                  Kaliteli Ürün
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-8 border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center">
          <p className="font-black text-purple-700">
            EKSİK GEDİK
          </p>

          <p className="mt-2 text-sm text-gray-400">
            Aradığın ne varsa burada.
          </p>
        </div>
      </footer>
    </main>
  );
}